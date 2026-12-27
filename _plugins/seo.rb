# frozen_string_literal: true

require "json"

# Page titles, descriptions, share pictures, breadcrumbs and edit dates.
class Seo < Jekyll::Generator
  priority :lowest
  GAME = "UBOAT"
  PARENT = {
    "achievements" => ["Achievements", "/achievements/"], "medals" => ["Medals", "/medals/"], "perks" => ["Reward skills", "/crew/rewards/"], "holidays" => ["Holidays", "/crew/holidays/"],
    "sailors" => ["Sailor specialities", "/crew/sailors/"], "reputation" => ["Headquarters", "/headquarters/"], "assignments" => ["Assignments", "/assignments/"], "trainings" => ["Tutorial", "/tutorial/"], "random_events" => ["Random events", "/random-events/"], "side_missions" => ["Side missions", "/side-missions/"], "modifiers" => ["Assignment modifiers", "/assignment-modifiers/"], "modes" => ["Game modes", "/game-modes/"], "emblems" => ["Emblems", "/emblems/"], "characters" => ["Characters", "/characters/"], "addons" => ["Add-ons", "/add-ons/"], "settings" => ["Game settings", "/settings/"], "stations" => ["Stations", "/stations/"], "interiors" => ["Submarine interiors", "/interiors/"], "events" => ["News and radio messages", "/events/"],
    "boats" => ["U-boats", "/u-boats/"], "torpedoes" => ["Torpedoes", "/torpedoes/"], "upgrades" => ["Upgrades", "/upgrades/"], "ships" => ["Ships", "/ships/"],
    "aircraft" => ["Aircraft", "/aircraft/"], "enemy" => ["Enemy equipment", "/enemy-equipment/"], "crew" => ["Crew skills", "/crew/"], "ports" => ["Ports", "/ports/"],
    "supplies" => ["Supplies", "/supplies/"], "guns" => ["Guns", "/guns/"], "projects" => ["Headquarters", "/headquarters/"], "campaigns" => ["Campaign starts", "/campaigns/"], "objectives" => ["Campaign objectives", "/objectives/"], "calculators" => ["Calculators", "/calculators/"], "mechanics" => ["How it works", "/how-it-works/"]
  }.freeze

  def generate(site)
    @site = site
    @dates = git_dates
    (site.pages.select { |p| p.html? || p.ext == ".md" } + site.documents).each { |d| finish(d) }
  end

  private

  def about(doc)
    set = doc.respond_to?(:collection) ? doc.collection.label : nil
    title = doc.data["title"]
    return [title, doc.data["description"]] if set.nil? || doc.data["description"]

    x = Game.row(@site, set, doc.data["data_id"] || doc.data["data_ids"]&.first)
    n = Game.method(:number)
    case set
    when "boats" then ["#{title}: depth, upgrades and stats", "#{title} in #{GAME}: test depth #{x['screen']['Test depth']}, hull fails below #{n.(x['gauge'])} m, #{x['screen']['Torpedoes']} torpedoes. Upgrades it can take, and how to get it."]
    when "upgrades" then ["#{title}: price, research and stats", "#{title} in #{GAME}: costs #{n.(x['price'][1])} on medium economy. #{x['text']}"]
    when "ships" then ["#{title}: speed, tonnage and reward", "#{title} (#{x['category'].downcase}) in #{GAME}: #{n.(x['speed_kn'])} knots, #{"draught #{n.(x['draught'])} m, " if x['draught'].to_f.positive?}pays #{n.(x['reward'])} when sunk.#{' Guns, sonar and who builds it.' if x['in_traffic']}"]
    when "aircraft" then ["#{title}: speed, range and weapons", "#{title} in #{GAME}: #{n.(x['speed_kn'])} knots, range #{n.(x['range_km'])} km, pays #{n.(x['reward'])} when shot down. Bombs, depth charges and radar."]
    when "crew" then ["#{title} (#{x['role']} skill)", "#{title} in #{GAME}: #{x['text']}"]
    when "ports" then ["#{title}: air raids, projects and campaigns", "#{title} in #{GAME}: #{x['raid'].to_f.positive? ? "air raid chance #{(x['raid'] * 100).round} percent, submarine pens, campaign starts and objectives from here." : "who owns it, when that changes and where it is on the map."}"]
    when "supplies" then ["#{title}: price and use", "#{title} in #{GAME}: #{"costs #{n.(x['price'][1])} on medium economy. " if x['price'][1].positive?}#{x['text']}"]
    when "guns" then ["#{title}: range, reload and who has it", "#{title} in #{GAME}: #{n.(x['calibre'])} mm shells, range #{n.(x['range'])} m, reloads in #{n.(x['reload'])} seconds.#{' The ships and aircraft that carry it.' if x['used_by'].any?}"]
    when "projects" then ["#{title}: headquarters project", "#{title} in #{GAME}: #{x['days']} days, #{x['reputation']} reputation, #{x['officer'].join(' or ').downcase}. What it gives and what it needs first."]
    when "enemy" then ["#{title}: range, dates and ships", "#{title} in #{GAME}: #{x['kind'] ? "#{x['kind'].downcase} of the enemy. Range, when each navy gets it and which ships carry it." : "damage #{n.(x['damage'])}, blast radius #{n.(x['blast'])} m.#{' How deep it goes and when it arrives.' if x['max_depth']}"}"]
    when "campaigns" then ["#{title} campaign start", "#{title} in #{GAME}: starts #{Game.date(x['date'])} with #{n.(x['budget'])} budget. #{x['text']}"]
    when "objectives" then ["#{title}: requirements and rewards", "#{title} in #{GAME}, open #{Game.date(x["start"])} to #{x["end"] > "1945-05-08" ? "the end of the war" : Game.date(x["end"])}. #{x['text']}"]
    when "achievements" then ["#{title} achievement", "How to get #{title} in #{GAME}: #{x['how'][0].downcase}#{x['how'][1..]}"]
    when "medals" then ["#{title}: points needed", "#{title} in #{GAME} takes #{n.(x['amount'])} #{x['points']} points. #{x['text']}"]
    when "perks" then ["#{title} (reward skill)", "#{title} in #{GAME}: #{x['who'].downcase} get it from a campaign objective. #{x['text']}"]
    when "holidays" then ["#{title} holiday", "#{title} in #{GAME}: #{x['days']} days, #{x['price'].zero? ? 'free' : "costs #{n.(x['price'])}"}. What it does for the crew and where you can start it."]
    when "sailors" then ["#{title} (sailor speciality)", "#{title} in #{GAME}: #{x['text']}"]
    when "reputation" then ["#{title}: reputation purchase", "#{title} in #{GAME} costs #{x['cost']} reputation. #{x['text']}"]
    when "assignments" then ["#{title}: pay and steps", "#{title} assignments in #{GAME}: pay by difficulty, what you are told to do and how often they come up."]
    when "emblems" then ["#{title} (emblem)", "The #{title} emblem in #{GAME}: how to get it, which campaign starts and flotillas have it, and the boats on its plaques."]
    when "characters" then ["#{title} (character)", x["hello"] ? "The #{title.downcase} in the ports of #{GAME}: what the player can ask for, and where to find them." : "#{title}, a character in #{GAME}: job, place and what the game says about them."]
    when "modes" then ["#{title} (game mode)", "#{title} in #{GAME}: how it works and which settings go with it."]
    when "addons" then ["#{title} (add-on)", "#{title}, an add-on for #{GAME}: what it contains and how to get it."]
    when "modifiers" then ["#{title} (assignment modifier)", "#{title}, an assignment modifier in #{GAME}: what it changes, how likely it is and what it pays."]
    when "side_missions" then ["#{title} (side mission)", "#{title}, a side mission in #{GAME}: when headquarters sends it, a walkthrough and what it pays."]
    when "random_events" then ["#{title} (random event)", "#{title}, a random event at sea in #{GAME}: when it can happen, what the choices do and how likely it is."]
    when "trainings" then ["#{title}: walkthrough", "#{title}, tutorial mission #{x['number']} of #{GAME}: every step, what it teaches and what is different while it runs."]
    when "settings" then ["#{title}: what the setting does", "#{title} in #{GAME}'s settings. #{x['about'].join(' ')} Choices: #{x['options'].map { |o| o['name'] }.join(', ')}."]
    when "stations"
      jobs = x["jobs"].map { |j| j["name"].downcase }
      rooms = x["places"].map { |p| p["room"] }.uniq
      ["#{title}: how it works and where it is", "#{title} in #{GAME}#{rooms.size.between?(1, 3) ? " (#{rooms.join(', ').downcase})" : ''}: what it does, who can work there#{', what extra sailors add' if x['jobs'].any? { |j| j['helpers'].any? }}#{', health and repair time' if x.dig('device', 'health').to_f.positive?}, and where to find it on each U-boat."]
    when "events" then ["#{title}: #{x['kind'].downcase}", "#{title} in #{GAME}: the #{x['kind'].downcase} of #{Game.date(x['date'])}, in full, and what it changes in the game."]
    when "interiors" then [title, "#{title} in #{GAME}: a cutaway of both sides of the boat with every station, bunk, tube and storage marked, and the size of each room."]
    else [title, nil]
    end
  end

  def picture(doc)
    set = doc.respond_to?(:collection) ? doc.collection.label : nil
    id = doc.data["data_id"]
    folders = { "boats" => %w[boat-drawings], "upgrades" => %w[gear], "ships" => %w[ships], "crew" => %w[skills], "supplies" => %w[items food], "guns" => %w[guns], "torpedoes" => %w[torpedoes],
                "medals" => %w[medals], "perks" => %w[perks], "holidays" => %w[holidays], "sailors" => %w[sailors], "assignments" => %w[assignments], "trainings" => %w[trainings], "emblems" => %w[emblems], "stations" => %w[stations], "interiors" => %w[boat-drawings] }[set] || []
    id ||= doc.data["data_ids"]&.first
    folders.map { |f| "/assets/img/#{f}/#{id}.webp" }.find { |f| File.exist?(File.join(@site.source, f)) }
  end

  def shorten(text, limit = 158)
    text = text.to_s.gsub(/<[^>]+>/, " ").gsub(/\s+/, " ").strip
    text.length <= limit ? text : "#{text[0, limit - 3].sub(/\s+\S*\z/, '').sub(/[\s,.:;]+\z/, '')}..."
  end

  def finish(doc)
    title, text = about(doc)
    home = doc.url == "/"
    name = @site.config["title"]
    seo = home ? "#{name}: unofficial stats for #{GAME}" : "#{title} | #{name}"
    doc.data["seo_title"] = seo.length > 70 ? "#{doc.data['title']} | #{name}" : seo
    doc.data["seo_description"] = shorten(text || @site.config["description"])
    doc.data["seo_image"] = picture(doc)
    parent = doc.respond_to?(:collection) ? PARENT[doc.collection.label] : nil
    doc.data["crumbs"] = home ? [] : [parent, [doc.data["title"], doc.url]].compact
    doc.data["changed"] = @dates[doc.respond_to?(:relative_path) ? doc.relative_path : doc.path]
    doc.data["json_ld"] = JSON.generate("@context" => "https://schema.org", "@graph" => graph(doc, home)).gsub("</", '<\/')
  end

  def graph(doc, home)
    base = @site.config["url"].to_s + @site.config["baseurl"].to_s
    game = { "@type" => "VideoGame", "@id" => "#{base}/#game", "name" => GAME, "url" => @site.config["steam_url"], "gamePlatform" => "PC", "genre" => "Submarine simulator", "author" => { "@type" => "Organization", "name" => "Deep Water Studio" } }
    page = { "@type" => "WebPage", "url" => "#{base}#{doc.url}", "name" => doc.data["title"], "description" => doc.data["seo_description"], "inLanguage" => "en", "about" => { "@id" => "#{base}/#game" } }
    page["dateModified"] = doc.data["changed"] if doc.data["changed"]
    return [game, page] if home

    list = [["Home", "/"], *doc.data["crumbs"]].each_with_index.map { |(t, u), i| { "@type" => "ListItem", "position" => i + 1, "name" => t, "item" => "#{base}#{u}" } }
    [game, page, { "@type" => "BreadcrumbList", "itemListElement" => list }]
  end

  # Last commit that touched each file. Empty outside a git checkout.
  def git_dates
    dates = {}
    now = nil
    IO.popen(["git", "-C", @site.source, "-c", "core.quotePath=false", "log", "--format=@%cI", "--name-only"], err: File::NULL, &:read).each_line(chomp: true) do |line|
      line.start_with?("@") ? now = line[1..] : (dates[line] ||= now unless line.empty?)
    end
    dates
  rescue Errno::ENOENT
    {}
  end
end
