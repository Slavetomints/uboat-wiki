# frozen_string_literal: true

require "cgi"
require "csv"
require "json"

# Every value table of the game as it is in the files: one page and one CSV per table under /raw-values/,
# and the rows about a page's own subject at the end of that page. The tables come from _raw_tables, made by build_raw.py.
module Raw
  # Which tables are searched for the subject of a page
  WHERE = {
    "boats" => %w[types slots customization], "torpedoes" => %w[equipment types], "upgrades" => %w[equipment slots], "ships" => %w[types slots], "aircraft" => %w[types slots],
    "enemy" => %w[equipment], "crew" => %w[engineer leader radioman shared], "supplies" => %w[equipment], "guns" => %w[equipment], "ports" => %w[static-entities types slots], "projects" => %w[tasks],
    "campaigns" => %w[campaigns], "objectives" => %w[campaign-objectives], "medals" => %w[decorations], "holidays" => %w[vacations], "reputation" => %w[reputation-purchases]
  }.freeze

  module_function

  def tables(site)
    site.config["raw_tables"] ||= Dir[File.join(site.source, "_raw_tables", "*.json")].sort.to_h { |f| (t = JSON.parse(File.read(f))).then { [t["id"], t] } }
  end

  def slug(text) = text.unicode_normalize(:nfkd).gsub(/[^\x00-\x7F]/, "").downcase.gsub(/[^a-z0-9]+/, "-").gsub(/\A-|-\z/, "")
  def cell(text) = CGI.escapeHTML(text).gsub("\n", "<br>")

  # raw name => page, for the first column of the big tables
  def links(site)
    site.config["raw_links"] ||= WHERE.each_with_object({}) do |(set, names), all|
      Game::SETS[set].each do |f|
        site.data[f]["data"].each { |r| (url = Game.url(site, set, r["id"])) && keys(r).each { |k| names.each { |t| all[[t, k]] ||= url } } }
      end
    end
  end

  def keys(row) = [row["file"], row["key"], row["name"], row["id"]].compact.map { |k| slug(k.to_s) }.uniq

  def table(site, raw, group)
    base = site.config["baseurl"]
    head = group["columns"].map { |c| "<th>#{cell(c)}</th>" }.join
    rows = group["rows"].map do |r|
      to = links(site)[[raw["id"], slug(r[0])]]
      first = to ? %(<a href="#{base}#{to}">#{cell(r[0])}</a>) : cell(r[0])
      "<tr><td>#{first}</td>#{r.drop(1).map { |c| "<td>#{cell(c)}</td>" }.join}</tr>"
    end
    %(<div class="scroll"><table class="data sortable raw"><thead><tr>#{head}</tr></thead><tbody>#{rows.join("\n")}</tbody></table></div>)
  end

  # Rows about one page, turned on their side: value name, value. A ship also gets its whole list of fittings.
  def about(site, page)
    set = page["collection"]
    ids = [page["data_id"], *page["data_ids"]].compact
    return "" unless WHERE[set] && ids.any?

    out = ids.flat_map do |id|
      mine = keys(Game.row(site, set, id))
      WHERE[set].flat_map do |name|
        raw = tables(site)[name]
        raw["groups"].flat_map do |g|
          g["index"] ||= g["rows"].group_by { |r| slug(r[0]) }
          hits = mine.flat_map { |k| g["index"][k] || [] }.uniq
          title = %(<a href="#{site.config['baseurl']}/raw-values/#{name}/">#{cell(raw['title'])}</a>)
          own = mine.include?(slug(g["name"])) ? ["<h3>#{title}: #{cell(g['name'])}</h3>#{table(site, raw, g)}"] : []
          next own if name == "slots"

          own + hits.map do |r|
            lines = g["columns"].zip(r).reject { |_, v| v.to_s.empty? }.map { |c, v| "<tr><th>#{cell(c)}</th><td>#{cell(v)}</td></tr>" }
            %(<h3>#{title}#{ids.size > 1 || hits.size > 1 ? ": #{cell(r[0])}" : ''}</h3><div class="scroll"><table class="data side raw"><tbody>#{lines.join}</tbody></table></div>)
          end
        end
      end
    end
    out.empty? ? "" : %(<h2>Raw values</h2><p>Every value as it is in the game files, also the ones the game does not use.</p>#{out.join})
  end

  module Filters
    def raw_about(page) = Raw.about(@context.registers[:site], page)
  end

  class Pages < Jekyll::Generator
    priority :high

    def generate(site)
      list = Raw.tables(site).values
      site.data["raw_index"] = list.group_by { |t| t["folder"] }.map { |k, v| { "name" => k, "tables" => v.map { |t| t.slice("id", "title", "rows").merge("columns" => t["groups"].flat_map { |g| g["columns"] }.uniq.drop(1).join(", ")) } } }
      list.each do |t|
        add(site, "raw-values/#{t['id']}", "index.html", "", "layout" => "raw", "title" => "Raw values: #{t['title']}", "raw" => t["id"], "description" => "The #{t['title']} table from UBOAT's game files, all #{Game.number(t['rows'])} rows and every column.")
        text = CSV.generate { |c| t["groups"].each { |g| c << ["Group", *g["columns"]]; g["rows"].each { |r| c << [g["name"], *r] } } }
        add(site, "data/raw", "#{t['id']}.csv", text, "layout" => nil, "sitemap" => false)
      end
    end

    def add(site, dir, name, text, data)
      page = Jekyll::PageWithoutAFile.new(site, site.source, dir, name)
      page.content = text
      page.data.merge!("render_with_liquid" => false, **data)
      site.pages << page
    end
  end

  class Tag < Liquid::Tag
    def render(context)
      site = context.registers[:site]
      t = Raw.tables(site)[context["page.raw"]]
      many = t["groups"].size > 1
      t["groups"].map { |g| (many ? "<h2>#{Raw.cell(g['name'].empty? ? 'Main' : g['name'])}</h2>" : "") + Raw.table(site, t, g) }.join("\n")
    end
  end
end

Liquid::Template.register_filter(Raw::Filters)
Liquid::Template.register_tag("raw_table", Raw::Tag)
