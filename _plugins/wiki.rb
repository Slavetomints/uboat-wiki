# frozen_string_literal: true

require "cgi"
require "json"

# Search index and the folded group lists. Runs after seo.rb, which works out descriptions and pictures.
class Wiki < Jekyll::Generator
  priority :lowest
  KINDS = { "boats" => "U-boat", "torpedoes" => "Torpedo", "upgrades" => "Upgrade", "ships" => "Ship", "aircraft" => "Aircraft", "enemy" => "Enemy equipment", "crew" => "Skill",
            "ports" => "Port", "supplies" => "Supplies", "guns" => "Gun", "projects" => "Project", "campaigns" => "Campaign start", "objectives" => "Objective", "calculators" => "Calculator", "mechanics" => "How it works",
            "achievements" => "Achievement", "medals" => "Medal", "perks" => "Reward skill", "holidays" => "Holiday", "sailors" => "Sailor speciality", "reputation" => "Reputation purchase",
            "assignments" => "Assignment", "trainings" => "Tutorial mission", "random_events" => "Random event", "side_missions" => "Side mission", "modifiers" => "Assignment modifier", "modes" => "Game mode", "emblems" => "Emblem", "characters" => "Character", "addons" => "Add-on", "settings" => "Game setting", "stations" => "Station", "interiors" => "Submarine interior", "events" => "Event" }.freeze
  SITE = %w[/about/ /sitemap/ /search/ /versions/ /changes/ /categories/ /data/ /privacy/].freeze

  def generate(site)
    @site = site
    @docs = site.pages.select { |p| p.html? || p.ext == ".md" } + site.documents
    site.data["changes"] = changes
    site.data["search"] = index
    site.data["navboxes"] = site.collections.reject { |name, c| name == "posts" || c.docs.empty? }.to_h do |name, c|
      docs = c.docs.sort_by { |d| [d.data["order"] || 999, d.data["title"].to_s] }
      [name, { "name" => Seo::PARENT[name][0], "url" => Seo::PARENT[name][1], "rows" => [[nil, docs]] }]
    end
  end

  private

  def index
    base = @site.config["baseurl"].to_s
    list = @docs.reject { |d| d.data["sitemap"] == false || d.url == "/" }.map do |d|
      kind = d.respond_to?(:collection) ? KINDS.fetch(d.collection.label) : d.data["layout"] == "category" ? "Category" : SITE.include?(d.url) ? "Site" : "Page"
      { "t" => d.data["title"], "k" => kind, "u" => base + d.url, "a" => names(d), "d" => summary(d), "i" => d.data["seo_image"] && base + d.data["seo_image"] }.compact
    end
    list
  end

  # Commits, newest first, with the wiki pages each one touched
  def changes
    pages = @docs.to_h { |d| [d.respond_to?(:relative_path) ? d.relative_path : d.path, d] }
    list = []
    IO.popen(["git", "-C", @site.source, "-c", "core.quotePath=false", "log", "-n", "60", "--format=@%H %cI %s", "--name-only"], err: File::NULL, &:read).each_line(chomp: true) do |line|
      if line.start_with?("@")
        id, date, text = line[1..].split(" ", 3)
        text = text.to_s.sub(/\A\w+(\([^)]*\))?!?: /, "")
        list << { "id" => id, "date" => date, "text" => "#{text[0]&.upcase}#{text[1..]}", "pages" => [] }
      elsif (doc = pages[line])
        list.last["pages"] << { "title" => doc.data["title"], "url" => doc.url }
      end
    end
    list
  rescue Errno::ENOENT
    []
  end

  # First line for link previews, without the words that are only there for search engines
  # YAML turns a bare ON or 88 into something that is not text, and the search script then stops
  def names(d)
    bad = Array(d.data["names"]).reject { |n| n.is_a?(String) }
    raise "#{d.relative_path}: put quotes around #{bad.join(', ')} in names" if bad.any?
    d.data["names"]
  end

  def summary(doc)
    text = doc.data["seo_description"].to_s.sub(/\A#{Regexp.escape(doc.data['title'].to_s)}(?: \(([^)]*)\))? in UBOAT[,:]?\s*/) { $1 ? "#{$1.capitalize}, " : "" }
    text.empty? ? text : "#{text[0].upcase}#{text[1..]}"
  end
end

# After every page is rendered: heading links, contents boxes and "What links here".
module WikiPages
  MARK = %r{<!--body-->(.*)<!--/body-->}m
  TOC_FROM = 4
  NOT_SOURCES = %w[/ /sitemap/ /search/ /404.html /compare/ships/ /versions/ /about/ /changes/ /categories/ /data/ /privacy/ /calculators/].freeze

  module_function

  def run(site)
    base = site.config["baseurl"].to_s
    docs = (site.pages + site.documents).select { |d| d.output&.match?(MARK) }
    by_url = docs.to_h { |d| [d.url, d] }
    links = Hash.new { |h, k| h[k] = [] }
    docs.each do |d|
      next if NOT_SOURCES.include?(d.url) || %w[section category].include?(d.data["layout"]) || d.data["local"]

      targets(d.output[MARK, 1], base).each { |u| links[u] << d if by_url[u] && u != d.url }
    end
    boxes = site.data["navboxes"].transform_values { |b| navbox(b, base) }
    docs.each do |d|
      box = boxes[d.collection.label].to_s.sub(%(<a href="#{base}#{d.url}">)) { |a| a.sub(">", ' aria-current="page">') } if d.respond_to?(:collection)
      d.output = d.output.sub("<!--navbox-->") { box.to_s }
      d.output = d.output.sub(MARK) { headings($1, d.url) }
      d.output = d.output.sub("<!--links-->") { backlinks(links[d.url], base) }
    end
  end

  def targets(html, base)
    html.scan(/href="#{Regexp.escape(base)}(\/[^"#?]*)/).flatten.uniq
  end

  def backlinks(from, base)
    return "" if from.empty?

    rows = from.sort_by { |d| d.data["title"].to_s.downcase }.map { |d| %(<li><a href="#{base}#{d.url}">#{CGI.escapeHTML(d.data['title'].to_s)}</a></li>) }
    %(<details class="fold"><summary>What links here (#{from.size})</summary><ul class="sitelist">#{rows.join}</ul></details>)
  end

  def navbox(box, base)
    rows = box["rows"].map do |label, docs|
      %(<div>#{"<dt>#{label}</dt>" if label}<dd>#{docs.map { |d| %(<a href="#{base}#{d.url}">#{CGI.escapeHTML(d.data['title'].to_s)}</a>) }.join(' ')}</dd></div>)
    end
    %(<details class="fold navbox"><summary>#{box['name']}</summary><dl>#{rows.join}</dl></details>)
  end

  def headings(html, url)
    return html if url == "/"

    seen = html.scan(/\bid="([^"]+)"/).flatten
    depth = 0
    toc = []
    out = html.gsub(%r{<(/?)(details|a|aside|button|blockquote)\b[^>]*>|<h2([^>]*)>(.*?)</h2>}m) do |tag|
      if $2
        depth += $1.empty? ? 1 : -1
        next tag
      end
      next tag if depth.positive?

      attrs, inner = $3, $4
      text = inner.gsub(%r{<sup class="src">.*?</sup>}, "").gsub(/<[^>]+>/, "").strip
      id = attrs[/\bid="([^"]+)"/, 1]
      unless id
        slug = Jekyll::Utils.slugify(CGI.unescapeHTML(text))
        id = slug
        n = 1
        id = "#{slug}-#{n += 1}" while seen.include?(id)
        seen << id
        attrs = %(#{attrs} id="#{id}")
      end
      toc << [id, text] unless text == "See also"
      %(<h2#{attrs}>#{inner}<a class="anchor" href="##{id}" aria-label="Link to #{text}">#</a></h2>)
    end
    box = toc.size < (out.include?("<!--toc-->") ? 2 : TOC_FROM) ? "" : %(<details class="toc" open><summary>Contents</summary><ul>#{toc.map { |id, text| %(<li><a href="##{id}">#{text}</a></li>) }.join}</ul></details>)
    return out.sub("<!--toc-->", box) if out.include?("<!--toc-->")

    box.empty? ? out : out.sub(/<h2/) { "#{box}<h2" }
  end
end

Jekyll::Hooks.register(:site, :post_render) { |site| WikiPages.run(site) }

