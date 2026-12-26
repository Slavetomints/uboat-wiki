# frozen_string_literal: true

require "csv"
require "json"

# Category pages and downloads, both built from _data. Runs before seo.rb, so the pages get titles and descriptions too.
class Categories < Jekyll::Generator
  priority :high
  SETS = %w[boats torpedoes upgrades ships aircraft enemy crew ports supplies campaigns objectives].freeze
  LABELS = {
    "achievements" => "Achievements", "aircraft" => "Aircraft", "assignments" => "Assignments", "boats" => "U-boats", "campaigns" => "Campaign starts", "depth_charges" => "Depth charges",
    "difficulty" => "Difficulty settings", "enemy_tech" => "Enemy equipment", "food" => "Food", "gear" => "Upgrades", "guns" => "Guns", "holidays" => "Holidays", "items" => "Items", "levels" => "Crew levels",
    "medals" => "Medals", "objectives" => "Campaign objectives", "perks" => "Perks", "ports" => "Ports", "projects" => "Headquarters projects", "sailors" => "Sailors", "ships" => "Ships", "skills" => "Crew skills",
    "reputation" => "Reputation purchases", "settings" => "Game settings", "stations" => "Stations", "events" => "News and radio messages", "medal_points" => "Medal points",
    "timeline" => "Timeline", "trainings" => "Tutorial missions", "random_events" => "Random events", "side_missions" => "Side missions", "modifiers" => "Assignment modifiers", "modes" => "Game modes", "emblems" => "Emblems", "characters" => "Characters", "addons" => "Add-ons", "torpedoes" => "Torpedoes"
  }.freeze

  def generate(site)
    @site = site
    @list = []
    build
    site.data["categories"] = @list
    downloads
  end

  private

  # Pages of a collection whose data row passes the test
  def pages(set, &test)
    @site.collections[set].docs.select { |d| (d.data["data_ids"] || [d.data["data_id"]]).compact.any? { |id| (x = Game.row(@site, set, id)) && test.(x) } }
  end

  def add(group, title, docs)
    return if docs.size < 2

    names = docs.map { |d| d.data["title"] }
    text = +"#{title} in UBOAT: "
    shown = names.take_while.with_index { |_, i| i.zero? || (text + names[0..i].join(", ")).length < 125 }
    text << shown.join(", ") << (shown.size < names.size ? " and #{names.size - shown.size} more." : ".")
    slug = Jekyll::Utils.slugify(title)
    page = Jekyll::PageWithoutAFile.new(@site, @site.source, "categories/#{slug}", "index.html")
    page.data.merge!("title" => title, "layout" => "category", "description" => text, "members" => docs.sort_by { |d| d.data["title"] }, "generated" => true)
    @site.pages << page
    entry = { "title" => title, "url" => "/categories/#{slug}/", "group" => group, "size" => docs.size }
    @list << entry
    docs.each { |d| (d.data["cats"] ||= []) << entry }
  end

  def plural(word) = word.end_with?("Craft") ? word : "#{word}s"

  def values(set, key)
    @site.data[{ "upgrades" => "gear", "crew" => "skills" }.fetch(set, set)]["data"].filter_map { |x| x[key] }.uniq.sort
  end

  def build
    values("ships", "category").each { |c| add "Ships", plural(c), pages("ships") { |x| x["category"] == c } }
    add "Ships", "Warships", pages("ships") { |x| x["military"] }
    add "Ships", "Unarmed ships", pages("ships") { |x| x["guns"].to_a.empty? && x["charges"].to_a.empty? }
    add "Ships", "Ships with depth charges", pages("ships") { |x| x["charges"].to_a.any? }
    add "Aircraft", "Aircraft with depth charges", pages("aircraft") { |x| x["charges"].to_a.any? }
    values("crew", "role").each { |r| add "Crew skills", "#{r} skills", pages("crew") { |x| x["role"] == r } }
    @site.data["boats"]["data"].each { |b| add "Upgrades", "Upgrades for the #{b['name']}", pages("upgrades") { |x| x["boats"].to_a.include?(b["id"]) } }
    add "Upgrades", "Upgrades that need a project", pages("upgrades") { |x| x["project"] }
    values("ports", "country").each { |c| add "Ports", "Ports: #{c}", pages("ports") { |x| x["country"] == c } }
    @site.data["boats"]["data"].each { |b| add "Campaigns", "Campaigns with the #{b['name']}", pages("campaigns") { |x| x["boat"] == b["id"] } }
  end

  def downloads
    @site.data["downloads"] = LABELS.map do |name, label|
      data = @site.data[name]
      data = data.merge("data" => settled(name, data["data"]))
      { "name" => label, "rows" => data["data"].size, "files" => [file("#{name}.json", JSON.pretty_generate(data)), file("#{name}.csv", csv(data["data"]))] }
    end
  end

  # Values we could not settle stay out of the downloads as well as off the pages
  UNSETTLED = { "ports" => %w[stocks], "items" => %w[sold_at], "gear" => %w[file], "projects" => %w[file args] }.freeze
  def settled(name, rows)
    rows = rows.reject { |r| r["id"].to_s.include?("improved-toilets") }
    rows = rows.map { |r| r.merge("rows" => r["rows"].select { |x| x["label"] }) } if name == "difficulty"
    rows.map { |r| r.except("file", *UNSETTLED[name]) }
  end

  def file(name, text)
    page = Jekyll::PageWithoutAFile.new(@site, @site.source, "data", name)
    page.content = text
    page.data.merge!("layout" => nil, "render_with_liquid" => false, "sitemap" => false)
    @site.pages << page
    { "url" => "/data/#{name}", "type" => name.split(".").last.upcase, "kb" => (text.bytesize / 1024.0).ceil }
  end

  def csv(rows)
    keys = rows.flat_map(&:keys).uniq
    CSV.generate { |out| out << keys; rows.each { |r| out << keys.map { |k| r[k].is_a?(Enumerable) ? JSON.generate(r[k]) : r[k] } } }
  end
end
