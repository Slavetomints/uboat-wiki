# frozen_string_literal: true

require "cgi"

# The first paragraph of every item page, written from the data: what the thing is, where it comes from and what its main numbers are.
# A page can turn it off with `lead: false` and write its own.
module Lead
  NUMBERS = %w[no one two three four five six seven eight nine ten eleven twelve].freeze
  THE = { "USA" => "the USA", "Netherlands" => "the Netherlands", "USSR" => "the USSR", "Argentine" => "Argentina", "Republic of Ireland" => "the Republic of Ireland", "German Reich" => "the German Reich", "Kingdom of Egypt" => "the Kingdom of Egypt" }.freeze
  WORDS = { "Fast Attack Craft" => "fast attack craft", "Escort Carrier" => "escort carrier" }.freeze

  module_function

  def html(site, page)
    set = page["collection"]
    return "" if page["lead"] == false || set.nil? || !respond_to?("lead_#{set}")

    id = page["data_id"]
    x = id && Game.row(site, set, id)
    @site = site
    text = begin
      public_send("lead_#{set}", x, page) or return ""
    rescue StandardError => e
      raise "lead of #{page['url']}: #{e.message} #{e.backtrace.first(3).join(' ')}"
    end
    text.split("\n\n").map { |p| "<p>#{p}</p>" }.join("\n")
  end

  def h(text) = CGI.escapeHTML(text.to_s)
  def b(text) = "<b>#{h(text)}</b>"
  def n(value) = Game.number(value)
  def day(value) = Game.date(value)
  def data(name) = @site.data[name]["data"]
  def to(set, id, text = nil) = Game.link(@site, set, id, text)
  def count(value) = NUMBERS[value] || n(value)
  def the(country) = THE[country] || country
  def a(word) = "#{word.match?(/\A(?:[aeio]|8|11|18)/i) ? 'an' : 'a'} #{word}"

  def list(items, word = "and")
    items = items.compact
    items.size < 3 ? items.join(" #{word} ") : "#{items[0..-2].join(', ')} #{word} #{items[-1]}"
  end

  def cash(prices) = prices.uniq.size == 1 ? "#{n(prices[1])} budget" : "#{n(prices[1])} budget on the medium economy setting, #{n(prices[0])} on easy and #{n(prices[2])} on hard"

  # Guns with the same calibre are one entry, "two 10.2 cm guns"
  def guns(rows)
    list(rows.group_by { |g| g["id"] }.map do |id, v|
      many = v.sum { |g| g["count"].to_i }
      gun = Game.row(@site, "guns", id)
      word = if gun["name"].match?(/\A(?:Artillery|Gun|Generic Gun|AAGun|MG) ?-? ?[\d.]+ ?cm/i) then "#{n(gun['calibre'] / 10.0)} cm #{gun['name'].start_with?('MG') ? 'machine gun' : 'gun'}#{'s' if many > 1}"
             else gun["name"].strip end
      "#{count(many)} #{to('guns', id, word)}"
    end)
  end

  def users(x, page, what)
    first, *rest = x["built"].sort_by { |c| c["date"] }
    return "It is in the game files, but #{what == 'ship' ? 'convoys, lone ships and patrols' : 'patrols'} never use it." unless first
    return "It belongs to #{the(first['name'])}, but convoys, lone ships and patrols never use it." unless x["in_traffic"]

    same, later = rest.partition { |c| c["date"] == first["date"] }
    text = "#{list([first, *same].map { |c| the(c['name']) })} #{same.any? ? 'have' : 'has'} it from #{first['date'] < '1939-09-01' ? 'before the start of the war' : day(first['date'])}"
    text += later.any? ? ", followed by #{list(later.map { |c| "#{the(c['name'])} in #{Date.parse(c['date']).strftime('%B %Y')}" })}." : "."
    text[0].upcase + text[1..]
  end

  def lead_ships(x, page)
    title = page["title"]
    kind = WORDS[x["category"]] || x["category"].downcase
    one = %w[admiral-hipper ms-rio-de-janeiro royal-oak].include?(x["id"])
    parts = ["#{'The ' if title.match?(/-class|class /i) && !one}#{b(title)} is #{one ? a(kind) : "a class of #{kind}"} in <i>UBOAT</i>. #{users(x, page, 'ship')}"]
    size = []
    size << "is #{n(x['length'])} m long" if x["length"].to_f.positive?
    if x["standard_t"].to_f.positive?
      size << (x["full_t"].to_f > x["standard_t"] ? "displaces #{n(x['standard_t'])} tonnes empty and #{n(x['full_t'])} fully loaded" : "displaces #{n(x['standard_t'])} tonnes")
    end
    size << "reaches #{n(x['speed_kn'])} knots"
    size << "has a crew of #{n(x['crew'])}" if x["crew"].to_i.positive?
    parts << "\n\n#{one ? 'It' : 'A ship of this class'} #{list(size)}."
    parts << " It draws #{n(x['draught'])} m of water, so a torpedo set deeper than that passes underneath." if x["draught"].to_f.positive?
    arms = x["guns"].any? ? "It is armed with #{guns(x['guns'])}." : (x["in_traffic"] ? "It carries no guns." : "The game files list no guns for it.")
    hunt = x["upgrades"].select { |u| u["slot"] == "Hydroacoustic Device" && u["fitted"] }.map { |u| data("enemy_tech").find { |t| t["name"] == u["fitted"] || t["file"] == u["fitted"] } }.compact
    sonar = hunt.map { |t| to("enemy", t["id"]) }
    if hunt.any? && x["charges"].any? then arms += " It hunts submarines with the #{list(sonar)} and depth charges."
    elsif hunt.any? then arms += " It listens for submarines with the #{list(sonar)}, but carries no depth charges."
    elsif x["charges"].any? then arms += " It carries depth charges, but no sonar of its own."
    end
    pay = " Sinking one pays #{n(x['reward'])} budget and #{x['iron_cross'].to_i.positive? ? "#{n(x['iron_cross'])} Iron Cross point#{'s' if x['iron_cross'] != 1}" : 'no Iron Cross points'}."
    parts << "\n\n#{arms}#{pay}"
    parts.join
  end

  def lead_aircraft(x, page)
    loads = x["charges"].map { |c| c["load"] }.compact.uniq.map { |c| (r = data("depth_charges").find { |d| c.include?(d["name"]) }) ? to("enemy", r["id"]) : h(c) }
    text = "The #{b(page['title'])} is an aircraft that hunts submarines in <i>UBOAT</i>. #{users(x, page, 'aircraft')}\n\nIt flies at #{n(x['speed_kn'].round)} knots (#{n(x['speed_kmh'])} km/h) and has a range of #{n(x['range_km'])} km#{x['crew'].to_i.positive? ? " with a crew of #{n(x['crew'])}" : ''}."
    text += " #{x['guns'].any? ? "Its guns are #{guns(x['guns'])}" : 'It has no guns'}#{loads.any? ? ", and it attacks with the #{list(loads)}" : ''}."
    text += " Shooting one down pays #{n(x['reward'])} budget and #{x['iron_cross'].to_i.positive? ? n(x['iron_cross']) : 'no'} Iron Cross point#{'s' if x['iron_cross'] != 1}."
    text
  end

  def lead_guns(x, page)
    from = x["used_by"].map { |u| u["id"] }.uniq
    text = "The #{b(page['title'])} is #{a("#{n(x['calibre'])} mm gun")} in <i>UBOAT</i>. It reaches #{n(x['range'])} m and reloads in #{n(x['reload'])} seconds"
    text += x["magazine"].to_f > 1 ? " after a magazine of #{n(x['magazine'])} rounds." : ", one shell at a time."
    text += from.any? ? " #{from.size == 1 ? 'One class of ship or aircraft carries' : "#{count(from.size).capitalize} classes of ships and aircraft carry"} it as standard." : ""
    text
  end

  def lead_ports(x, page)
    side = x["country"]
    text = "#{b(page['title'])} is a port controlled by #{the(side)} on the campaign map of <i>UBOAT</i>, at #{coord(x['lat'], 'N', 'S')}, #{coord(x['lon'], 'E', 'W')}."
    text += " Aircraft raid it at times while a U-boat is in port." if x["raid"].to_f.positive?
    text
  end

  def coord(value, plus, minus)
    d = value.abs
    "#{d.floor}°#{((d % 1) * 60).floor.to_s.rjust(2, '0')}′ #{value.negative? ? minus : plus}"
  end

  def lead_projects(x, page)
    who = x["officer"].include?("Any") ? "any officer" : a(list(x["officer"].map(&:downcase), "or"))
    gives = x["unlocks"].map do |u|
      %w[gear torpedoes items].filter_map { |f| (r = data(f).find { |q| q["file"] == u }) && to({ "gear" => "upgrades", "torpedoes" => "torpedoes", "items" => "supplies" }[f], r["id"]) }.first
    end.compact
    text = "#{b(page['title'])} is a project at #{%(<a href="#{@site.config['baseurl']}/headquarters/">headquarters</a>)} in <i>UBOAT</i>. It takes #{who} #{n(x['days'])} days and costs #{x['reputation'].to_i.zero? ? 'no' : n(x['reputation'])} reputation."
    text += " Those numbers count from #{day(x['date'])}; before that date it takes longer and costs more." if x["date"] && x["date"] > "1939-09-01"
    text += case x["kind"]
            when "LocateDefenses" then " When it is done, the defences of that port are shown on the map."
            when "MoveUnitAreaOfOperation" then " It moves a supply submarine to another part of the ocean."
            else gives.any? ? " It gives access to #{list(gives)}." : "" end
    text
  end

  def lead_campaigns(x, page)
    "#{b(page['title'])} is a campaign start in <i>UBOAT</i>. It begins on #{day(x['date'])} in #{to('ports', x['port'])} with the #{x['flotilla'].sub(/\AThe /i, '')}, with a #{to('boats', x['boat'])} and #{n(x['budget'])} budget."
  end

  def lead_objectives(x, page)
    text = "#{b(page['title'])} is a campaign objective in <i>UBOAT</i>. It can be taken from #{day(x['start'])} until #{x['end'] > '1945-05-08' ? 'the end of the war' : day(x['end'])}."
    text += " It asks for #{n(x['grt'][0])} GRT of enemy shipping for bronze, #{n(x['grt'][1])} for silver and #{n(x['grt'][2])} for gold." if x["grt"]
    text += " It can only be taken with the #{list(x['boats'].map { |i| to('boats', i) }, 'or')}." if x["boats"]
    text
  end

  def lead_torpedoes(x, page)
    return unless x

    far = x["settings"].max_by { |s| s["range"] }
    quick = x["settings"].max_by { |s| s["speed_kn"] }
    text = "The #{b(page['title'])} is #{x['prototype'] ? 'a prototype' : 'a version'} of the #{x['model']} torpedo in <i>UBOAT</i>. It runs #{n(far['range'])} m at #{n(far['speed_kn'])} knots"
    text += quick["speed_kn"] == far["speed_kn"] ? "." : ", or #{n(quick['range'])} m at its highest speed of #{n(quick['speed_kn'])} knots."
    text += " It #{x['price'].any?(&:positive?) ? "costs #{cash(x['price'])}" : 'is free'}#{x['project'] ? ", and has to be unlocked with the project #{to('projects', x['project'])}" : ''}."
    text
  end

  GEAR = { "Hydrophones" => "a hydrophone", "Radar detectors" => "a radar detector", "Snorkels" => "a snorkel", "Batteries" => "a set of batteries", "Conning towers" => "a conning tower" }.freeze
  def lead_upgrades(x, page)
    return "#{b(page['title'])} is the option in <i>UBOAT</i> to sail without a deck gun. It fits the #{list(x['boats'].map { |i| to('boats', i) })}." if x["id"].include?("removed")

    std = x["standard_on"].to_a
    text = "#{x['kind'] == 'Batteries' ? '' : 'The '}#{b(page['title'])} #{x['kind'] == 'Batteries' ? 'are' : 'is'} #{GEAR[x['kind']] || 'a deck gun'} for U-boats in <i>UBOAT</i>. #{x['kind'] == 'Batteries' ? 'They fit' : 'It fits'} the #{list(x['boats'].map { |i| to('boats', i) })}"
    text += std.any? && std.sort == x["boats"].sort ? ", and #{x['boats'].size == 1 ? 'comes with it' : 'comes with all of them'}." : std.any? ? " and #{x['kind'] == 'Batteries' ? 'are' : 'is'} standard on the #{list(std.map { |i| to('boats', i) })}." : "."
    text += " The price is #{cash(x['price'])}#{x['project'] ? ", after the project #{to('projects', x['project'])}" : ''}." if x["price"].any?(&:positive?)
    text
  end

  def lead_enemy(x, page)
    return unless x

    if x["blast"]
      return "The #{b(page['title'])} is a bomb dropped by aircraft in <i>UBOAT</i>. It does damage up to #{n(x['blast'])} m from the explosion." if x["max_depth"].nil?

      return "The #{b(page['title'])} is a depth charge in <i>UBOAT</i>. #{x['british_from'] ? "British ships carry it from #{day(x['british_from'])}. " : ''}It goes off at #{n(x['max_depth'])} m at the deepest and does damage up to #{n(x['blast'])} m from the explosion."
    end

    kind = { "Sonar" => "a sonar and hydrophone set carried by escorts", "Ship radar" => "a radar carried by ships", "Aircraft radar" => "a radar carried by aircraft", "Radio direction finder" => "a radio direction finder carried by ships", "Hedgehog" => "a weapon of escorts" }[x["kind"]]
    text = "The #{b(page['title'])} is #{kind} in <i>UBOAT</i>."
    text += " Its sonar reaches #{n(x['sonar_range'])} m#{x['hydrophone_range'] ? " and its hydrophones #{n(x['hydrophone_range'])} m" : ''}." if x["sonar_range"].to_f.positive?
    text += " Its hydrophones reach #{n(x['hydrophone_range'])} m." if x["hydrophone_range"] && !x["sonar_range"].to_f.positive?
    text += " It works on a wavelength of #{n(x['wavelength_cm'])} cm and reaches #{n(x['radar_range'] / 1000.0)} km." if x["radar_range"] && x["wavelength_cm"]
    text += " #{x['issued'].size == 1 ? "#{the(x['issued'][0]['country']).sub(/\Athe/, 'The')} gets it on" : "#{count(x['issued'].size).capitalize} countries get it, the first of them on"} #{day(x['issued'].map { |i| i['date'] }.min)}." if x["issued"].to_a.any?
    text
  end

  def lead_crew(x, page)
    return unless x

    who = x["role"] == "Any officer" ? "any officer" : "#{x['role'].downcase}s"
    return "#{b(page['title'])} is one of the three classes of officer in <i>UBOAT</i>, and also the skill that every officer of the class starts with." if x["starting"]

    if x["tier"] == "Personal"
      "#{b(page['title'])} is a personal skill in <i>UBOAT</i>. Personal skills belong to the officer from the moment they are recruited and cannot be learned, and officers of every class can have them."
    else
      "#{b(page['title'])} is #{a("#{x['tier'].downcase} skill")} of #{who} in <i>UBOAT</i>. It is bought with a skill point, which officers earn by going up in level."
    end
  end

  def lead_supplies(x, page)
    return unless x

    group = page["group"]
    kind = { "food" => "a kind of food", "trade-goods" => "a trade good", "ammunition" => "a kind of ammunition" }[group] || "an item"
    title = page["title"]
    many = title.end_with?("s") && !title.end_with?("ss", "us")
    name = group || many ? b(title) : "The #{b(title.match?(/\A(?:Enigma|Karabiner)/) ? title : title[0].downcase + title[1..])}"
    name, many = b("Tyres"), true if page["data_id"] == "tire"
    name = b(title) if %w[champagne coffee lubricant].include?(page["data_id"])
    kind = kind.sub(/\Aan? (item|trade good)/) { "#{$1}s" } if many
    text = "#{name} #{many ? 'are' : 'is'} #{kind} in <i>UBOAT</i>. "
    text += "One storage slot holds #{n(x['stack'])}" if x["stack"].to_i > 1
    text += "One takes up a whole storage slot" if x["stack"].to_i == 1
    text += x["price"].any?(&:positive?) && x["stack"] ? ", and the price is #{cash(x['price'])}." : (x["stack"] ? "." : "")
    text
  end

  def lead_achievements(x, page)
    "#{b(page['title'])} is a Steam achievement in <i>UBOAT</i>#{ { 'Campaign objectives' => ' that belongs to a campaign objective', 'Medals' => ' that is earned with a medal', 'Tonnage' => ' for the tonnage sunk on one assignment', 'Sinking ships' => ' for combat', 'Finishing a campaign' => ' for finishing a campaign' }[page['group']]}."
  end

  POINTS = { "Iron Cross" => "Iron Cross points, which come from sinking ships and completing assignments", "Iron Cross Non Combatant" => "Iron Cross points earned outside combat", "War Badge" => "war badge points, which come from patrols", "Wound Badge" => "wound badge points, which come from being injured" }.freeze
  def lead_medals(x, page)
    "The #{b(page['title'])} is a medal for officers in <i>UBOAT</i>. An officer needs #{n(x['amount'])} #{x['points'].sub(' Non Combatant', '').sub('Iron Cross', 'Iron Cross').sub('War Badge', 'war badge').sub('Wound Badge', 'wound badge')} points#{x['points'].include?('Non') ? ' from work outside combat' : ''} for it."
  end

  def lead_perks(x, page)
    "#{b(page['title'])} is a reward skill in <i>UBOAT</i>. #{x['who']} #{x['who'].start_with?("All") ? "get" : "gets"} it as the #{x['stage']} reward of the campaign objective #{to('objectives', x['objective'])}, and it cannot be learned in any other way."
  end

  def lead_events(x, page)
    how = x["kind"] == "Newspaper" ? "a newspaper story" : "a radio message from headquarters"
    "#{b(page['title'])} is #{how} in <i>UBOAT</i>, dated #{day(x['date'])}."
  end

  def lead_holidays(x, page)
    "#{b(page['title'])} is a holiday the crew can be sent on between patrols in <i>UBOAT</i>. It lasts #{n(x['days'])} days and #{x['price'].zero? ? 'costs nothing' : "costs #{n(x['price'])} budget"}#{x['ports'].any? ? ", and can be started from #{list(x['ports'].map { |i| to('ports', i) }, 'or')}" : ', and can be started from any home port except Penang'}#{x['from_start'] ? '' : '. It is not open at the start of a campaign and has to be unlocked first'}."
  end

  def lead_sailors(x, page)
    "#{b(page['title'])} is one of the #{count(data('sailors').size)} specialities a sailor can have in <i>UBOAT</i>. It grows stronger with every sailor on board who has it."
  end

  def lead_reputation(x, page)
    text = "#{b(page['title'])} is a permanent advantage in <i>UBOAT</i> that is bought at headquarters for #{n(x['cost'])} reputation."
    text += " #{list(x['needs'].map { |i| to('reputation', i) rescue nil })} has to be bought first." if x["needs"].any? && (x["needs"].all? { |i| to("reputation", i) } rescue false)
    text
  end

  def lead_settings(x, page)
    text = "#{b(page['title'])} is a setting of <i>UBOAT</i> that is chosen when a new game is started. It has #{count(x['options'].size)} choices: #{list(x['options'].map { |o| h(o['name']) })}."
    text += x["realism"] ? " It counts towards the #{%(<a href="#{@site.config['baseurl']}/calculators/realism/">realism score</a>)}." : ""
    text
  end

  def lead_boats(x, page)
    return "The #{b(page['title'])} is a U-boat in <i>UBOAT</i> that comes with the Type IX DLC." unless x["crew"]

    s = x["screen"]
    text = "The #{b(page['title'])} is one of the U-boats the player can command in <i>UBOAT</i>. It has room for a crew of #{n(x['crew'])} and has #{x['tubes'].sub(/(\d+) bow, (\d+) stern/) { "#{count($1.to_i)} torpedo tubes in the bow and #{count($2.to_i)} in the stern" }.sub(/\A(\d+) bow\z/) { "#{count($1.to_i)} torpedo tubes in the bow" }}. Its hull is crushed at #{n(x['crush'])} m."
    text += " #{count(x['campaigns'].size).capitalize} of the campaign starts #{x['campaigns'].size == 1 ? 'uses' : 'use'} it." if x["campaigns"].any?
    text
  end

  module Filters
    # Puts the lead at the start of the article text
    def with_lead(content, page)
      lead = Lead.html(@context.registers[:site], page)
      lead.empty? ? content : content.sub('<div class="prose">') { "#{$&}\n#{lead}" }
    end
  end
end

Liquid::Template.register_filter(Lead::Filters)
