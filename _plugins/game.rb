# frozen_string_literal: true

require "cgi"

# Looks things up in the generated data files and links them to their page, if there is one yet.
module Game
  # collection => data files its pages are about
  SETS = {
    "boats" => %w[boats dlc_boats], "torpedoes" => %w[torpedoes], "upgrades" => %w[gear], "ships" => %w[ships], "aircraft" => %w[aircraft],
    "enemy" => %w[enemy_tech depth_charges], "crew" => %w[skills], "ports" => %w[ports], "supplies" => %w[items food],
    "guns" => %w[guns], "projects" => %w[projects], "campaigns" => %w[campaigns], "objectives" => %w[objectives],
    "achievements" => %w[achievements], "medals" => %w[medals], "perks" => %w[perks], "holidays" => %w[holidays], "sailors" => %w[sailors],
    "reputation" => %w[reputation], "assignments" => %w[assignments], "trainings" => %w[trainings], "random_events" => %w[random_events], "side_missions" => %w[side_missions], "modifiers" => %w[modifiers], "modes" => %w[modes], "emblems" => %w[emblems], "characters" => %w[characters jobs], "addons" => %w[addons], "settings" => %w[settings], "interiors" => %w[boats], "events" => %w[events]
  }.freeze

  module_function

  def row(site, set, id)
    (SETS[set] || [set]).each { |f| (site.data[f]["data"].find { |x| x["id"] == id } || next).then { |x| return x } }
    raise "#{set} has no #{id}"
  end

  # A page is about its data_id, and about everything in its data_ids
  def pages(site)
    site.config["game_pages"] ||= site.collections.each_with_object({}) do |(label, c), all|
      c.docs.each { |d| [d.data["data_id"], *d.data["data_ids"]].compact.each { |id| all[[label, id]] = d.url } }
    end
  end

  def url(site, set, id)
    pages(site)[[set, id]]
  end

  def link(site, set, id, text = nil)
    text = CGI.escapeHTML(text || row(site, set, id)["name"])
    to = url(site, set, id)
    to ? %(<a href="#{site.config['baseurl']}#{to}">#{text}</a>) : text
  end

  def number(value)
    whole, part = value.to_s.split(".")
    part = nil if part.to_s.match?(/\A0*\z/)
    [whole.gsub(/(\d)(?=(\d{3})+\z)/, '\1,'), part].compact.join(".")
  end

  # Prices come as [easy, medium, hard]
  def price(list)
    return "Free" if list.all?(&:zero?)

    %(<span class="cash">#{number(list[1])}</span> <small>Easy #{number(list[0])}, hard #{number(list[2])}</small>)
  end

  def date(value)
    Date.parse(value.to_s).strftime("%-d %B %Y")
  end

  module Filters
    def ref(id, set, text = nil) = Game.link(@context.registers[:site], set, id, text)
    def refs(ids, set) = (ids || []).map { |id| ref(id, set) }.join(", ")
    def find_row(id, set) = Game.row(@context.registers[:site], set, id)
    def num(value) = value.nil? ? "" : Game.number(value)
    def day(value) = value ? Game.date(value) : ""
    def art(id, kind) = @context.registers[:site].data["art"]["data"].dig(kind, id)

    def paragraphs(text)
      text.to_s.split("\n").reject { |l| l.strip.empty? }.map { |l| "<p>#{CGI.escapeHTML(l.strip)}</p>" }.join
    end

    # Prices come as [easy, medium, hard]
    def price(list)
      Game.price(list)
    end

    # "6000 Budget" => "6,000 budget"
    def reward(text)
      count, what = text.match(/\A([\d.]+) (.+)\z/)&.captures
      return "Boat upgrade point" if text == "1 Ship Upgrade"
      # "Skipper Perk - Ace" goes to the skill, "Send Officer To Naval Academy Unlock" to the project
      site = @context.registers[:site]
      if (perk = text[/ Perk - (.+)/, 1])
        id = site.data["perks"]["data"].find { |x| x["name"] == perk }["id"]
        return "Skill: #{Game.link(site, 'perks', id)}"
      end
      if text.end_with?(" Unlock")
        id = text.delete_suffix(" Unlock").downcase.gsub(/[^a-z0-9]+/, "-")
        return "Project: #{Game.link(site, 'projects', id)}"
      end
      return "Headquarters officer" if text == "Headquarter Officer"
      return text unless count
      return "Milk cow" if what == "Milk Cow"

      kind = { "Budget" => "cash", "Reputation" => "standing" }[what]
      said = "#{Game.number(count)} #{what == 'XP' ? what : what.downcase}"
      kind ? %(<span class="#{kind}">#{said}</span>) : said
    end
  end

  # How deep a boat can go next to how deep British depth charges go off. Drawn like the height lines on the ship cards, but downwards.
  class DepthScale < Liquid::Tag
    STEP = 50

    def initialize(tag, text, tokens)
      super
      @arg = text.strip
    end

    def render(context)
      site = context.registers[:site]
      boat = @arg.empty? ? nil : Game.row(site, "boats", context[@arg] || @arg)
      rules = site.data["rules"]["data"]
      charges = site.data["depth_charges"]["data"].select { |c| c["british_from"] }.sort_by { |c| c["british_from"] }
      reach = charges.map { |c| c["max_depth"] + c["blast"] * (1 + c["max_depth"] / rules["charge_growth_depth"].to_f) }
      @floor = (reach.max / STEP).ceil * STEP
      lines = (0..@floor).step(STEP).map { |d| %(<i style="top:#{at(d)}"><b>#{d}</b></i>) }.join
      limits = boat ? limit(boat["screen"]["Test depth"].to_i, "Test depth") + limit(boat["gauge"].round, "Hull fails", "fail") : ""
      bars = charges.zip(reach).map do |c, r|
        max = c["max_depth"]
        %(<span class="charge"><em>#{c['british_from'][0, 4]}</em><i class="goes" style="height:#{at(max)}"><b>#{max.round}</b></i><i class="blast" style="top:#{at(max)};height:#{at(r - max)}"></i></span>)
      end.join
      words = charges.zip(reach).map { |c, r| "From #{c['british_from'][0, 4]} depth charges go off down to #{c['max_depth'].round} m and their blast reaches #{r.round} m." }
      words.unshift("#{boat['name']}: test depth #{boat['screen']['Test depth'].to_i} m, hull fails below #{boat['gauge'].round} m.") if boat
      size = boat && site.data["art"]["data"]["boat-outlines"][boat["id"]]
      long = boat && boat["screen"]["Length"].tr(",", ".").to_f
      drawing = size ? %(<img class="boat" src="#{site.config['baseurl']}/assets/img/boat-outlines/#{boat['id']}.webp" alt="" width="#{size[0]}" height="#{size[1]}" style="width:calc(var(--tall) * #{(long / @floor).round(4)})">) : ""
      %(<figure class="depth plate#{' with-boat' if boat}"><div class="water" role="img" aria-label="#{CGI.escapeHTML(words.join(' '))}">#{lines}#{drawing}<div class="limits">#{limits}</div><div class="charges">#{bars}</div></div>) +
        %(<figcaption>Depth in metres. The dark bars are how deep British depth charges go off, by the year they arrive. The pale ends are how far the blast reaches below that.#{" The boat is drawn to the same scale." if size}</figcaption></figure>)
    end

    private

    def at(depth) = "#{(100.0 * depth / @floor).round(2)}%"
    def limit(depth, text, kind = "") = %(<span class="limit #{kind}" style="top:#{at(depth)}">#{text} #{depth} m</span>)
  end

  # The game's own depth gauge for a boat, with a needle to move and what can reach you at that depth
  class DepthGauge < Liquid::Tag
    def render(context)
      site = context.registers[:site]
      boat = Game.row(site, "boats", context[@markup.strip])
      rules = site.data["rules"]["data"]
      face = boat["name"].start_with?("Type II") ? "ii" : "vii"
      per = rules["gauge_#{face}"]
      test = boat["screen"]["Test depth"].to_i
      crush = boat["gauge"].round
      charges = site.data["depth_charges"]["data"].select { |c| c["british_from"] }.sort_by { |c| c["british_from"] }
      rows = [row("Hull limit, #{crush} m", "below", crush, "Below it", "Holds", test > crush)]
      charges.each do |c|
        to = (c["max_depth"] + c["blast"] * (1 + c["max_depth"] / rules["charge_growth_depth"].to_f)).round
        rows << row("Depth charges from #{c['british_from'][0, 4]}", "to", to, "Can reach you", "Out of reach", test <= to)
      end
      size = site.data["art"]["data"]["ui"]["gauge-#{face}"]
      turn = rules["gauge_start"] + test / per
      %(<div class="gauge" data-per-degree="#{per}" data-start="#{rules['gauge_start']}" data-stop="#{rules['gauge_stop']}"><div class="dial"><img src="#{site.config['baseurl']}/assets/img/ui/gauge-#{face}.webp" alt="The game's depth gauge" width="#{size[0]}" height="#{size[1]}"><i class="needle" style="rotate:#{turn.round(1)}deg"></i></div>) +
        %(<div class="reading"><label for="depth">Your depth <output for="depth">#{test} m</output></label><input type="range" id="depth" min="0" max="360" step="5" value="#{test}"><table><tbody>#{rows.join}</tbody></table></div></div>)
    end

    private

    def row(name, kind, depth, yes, no, hit) = %(<tr data-#{kind}="#{depth}" data-yes="#{yes}" data-no="#{no}"#{' class="hit"' if hit}><th scope="row">#{name}</th><td>#{hit ? yes : no}</td></tr>)
  end

  # Entries of a section page. Everything in the game is listed, with a link once it has a page.
  class Sections < Jekyll::Generator
    priority :low

    def generate(site)
      site.pages.each do |page|
        next unless (set = page.data["set"])

        rows = page.data["from"] ? site.data[page.data["from"]]["data"] : SETS[set].flat_map { |f| site.data[f]["data"] }
        rows = rows.select { |r| r["in_traffic"] } if page.data["only"] == "in_traffic"
        by = page.data["by"]
        docs = (site.collections[set]&.docs || []).to_h { |d| [d.data["data_id"], d] }
        groups = rows.group_by { |r| by && (r.key?(by) ? r[by] : docs[r["id"]]&.data&.fetch(by, nil)) }
        order = page.data["order"]
        groups = order.map { |o| [o, groups.delete(o)] }.reject { |_, r| r.nil? } + groups.to_a if order
        folder = page.data["art"]
        page.data["entries"] = groups.map do |label, list|
          list = list.sort_by { |r| r["name"].downcase } if page.data["sort"] == "name"
          items = list.map do |r|
            file = folder == "renders" ? "#{r["id"]}-quarter" : r["id"]
            from = Array(folder).find { |f| site.data["art"]["data"].dig(f, file) }
            size = from && site.data["art"]["data"][from][file]
            img = from && "/assets/img/#{from}/#{file}.webp"
            if !from && %w[ships aircraft].include?(set)   # no drawing: the game's model, else a photo of the real one
              if (size = site.data["art"]["data"]["renders"]["#{r["id"]}-quarter"]) then img = "/assets/img/renders/#{r["id"]}-quarter.webp"
              elsif (photo = site.data["photos"]["data"].find { |q| q["id"] == r["id"] }) then size, img = photo["size"], "/assets/img/photos/#{r["id"]}.webp"
              end
            end
            about = r[page.data["about"]] if page.data["about"]
            about = Game.date(about) if about.to_s.match?(/\A\d{4}-\d\d-\d\d\z/)
            { "id" => r["id"], "name" => docs[r["id"]]&.data&.fetch("title", nil) || r["name"], "url" => Game.url(site, set, r["id"]), "size" => size,
              "img" => img, "about" => about, "price" => page.data["priced"] && r["price"] && (r["price"].all?(&:zero?) && r["standard_on"]&.any? ? "Comes fitted" : (Game.price(r["price"]) unless r["price"].all?(&:zero?))) }
          end
          { "label" => (page.data["labels"] || {})[label.to_s] || label, "items" => items }
        end
      end
    end
  end
end

Liquid::Template.register_filter(Game::Filters)
Liquid::Template.register_tag("depth_scale", Game::DepthScale)
Liquid::Template.register_tag("depth_gauge", Game::DepthGauge)
Jekyll::Hooks.register(:site, :after_reset) { |site| site.config.delete("game_pages") }
