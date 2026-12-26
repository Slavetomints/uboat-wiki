# frozen_string_literal: true

require "cgi"

# Numbered source marks and the Sources list at the end of a page.
# A page says where each section comes from in its front matter: `sources: { "Lead": [code], "Heat": [code, sums] }`.
# A page can also cite right in the text with {% src key %}, see history.rb.
# Keys are h2 headings and Lead is everything before the first one. The kinds are in _data/sources.yml, with a default for each part of the site.
module Sources
  BODY = %r{<!--body-->(.*)<!--/body-->}m
  SKIP = ["See also", "Guides"].freeze
  NOT_TEXT = %r{<(noscript|nav|figure|button|label|aside|blockquote|details(?! class="spoilers"))\b.*?</\1>|<ul class="(?:cards|names)[^"]*">.*?</ul>|<p class="[^"]*\bhint\b[^"]*">.*?</p>}m

  module_function

  def run(site)
    @kinds = site.data["sources"]["kinds"].merge(site.data["history_sources"] || {}) { |k, *| raise "source #{k} is in both files" }
    site.data["photos"]["data"].each do |q|
      @kinds["photo:#{q["id"]}"] = { "text" => "Photo: #{q["caption"].gsub(/<[^>]+>/, "")}. #{q["credit"]}. #{q["licence"].sub(/\A[a-z]/, &:upcase)}. Wikimedia Commons.", "link" => q["page"] }
    end
    @defaults = site.data["sources"]["defaults"]
    @build = site.config["game_build"]
    (site.pages + site.documents).each do |d|
      next unless d.output&.include?("<!--sources-->")

      wanted = d.data["sources"] || @defaults[part(d)] || {}
      list = []
      d.output = d.output.sub(BODY) { "<!--body-->#{mark($1, wanted, list, d.url, own: d.data["sources"])}<!--/body-->" }
      list << "art" if d.output[BODY, 1].match?(%r{/assets/img/(?!photos/)}) && !list.include?("art")
      list.concat(d.output[BODY, 1].scan(%r{/assets/img/photos/([a-z0-9-]+)\.webp}).map { |(id)| "photo:#{id}" }.uniq)
      d.output = d.output.sub("<!--sources-->") { block(list, site) }
    end
  end

  def part(doc)
    doc.respond_to?(:collection) ? doc.collection.label : doc.url
  end

  def mark(html, wanted, list, url, own:)
    parts = html.split(/(?=<h2\b)/)
    parts.unshift("") if html.start_with?("<h2")
    left = wanted.keys - %w[Lead All]
    out = parts.each_with_index.map do |text, i|
      name = i.zero? ? "Lead" : CGI.unescapeHTML(text[%r{<h2[^>]*>(.*?)</h2>}m, 1].to_s.gsub(/<[^>]+>/, "")).strip.tr("“”‘’", %q(""''))
      left.delete(name)
      cited = text.include?("<!--src:")
      text = text.gsub(/<!--src:(.*?)-->/) { sups($1.split, list, url) } if cited
      kinds = wanted[name] || (SKIP.include?(name) || cited ? nil : wanted["All"])
      kinds ? place(text, kinds, list, url) : text
    end
    raise "#{url}: sources names a section that is not on the page: #{left.join(', ')}" if own && left.any?

    out.join
  end

  def sups(kinds, list, url)
    numbers = kinds.map do |k|
      raise "#{url}: unknown source #{k}" unless @kinds.key?(k)

      list << k unless list.include?(k)
      list.index(k) + 1
    end
    numbers.sort.map { |n| %(<sup class="src"><a href="#source-#{n}" aria-label="Source #{n}">[#{n}]</a></sup>) }.join
  end

  # Marks go where Wikipedia puts them: after the last sentence of a section, or on a line under the table when it has no text.
  # Never in a heading. A section with neither, such as a map or a row of pictures, only adds to the list.
  def place(html, kinds, list, url)
    sup = sups(kinds, list, url)
    masked = html.gsub(NOT_TEXT) { |s| " " * s.length }
    at = nil
    masked.scan(%r{<(p|li)\b[^>]*>((?:(?!<(?:p|li|ul|ol|table|div)\b).)*?)</\1>}m) { at = $~.end(2) if sentence?($2) }
    return html.dup.insert(at, sup) if at

    table = masked.rindex("</table>")
    return html unless table

    line = %(<p class="src-line">Source: #{sup}</p>)
    table += "</table>".length
    table += "</div>".length if masked[table..].start_with?("</div>")
    html.dup.insert(table, line)
  end

  # Rows of links and buttons are not something to cite
  def sentence?(html)
    html.gsub(%r{<(a|button)\b.*?</\1>}m, "").gsub(/<[^>]+>/, "").match?(/[[:alnum:]].*[[:alnum:]]/m)
  end

  def block(list, site)
    return "" if list.empty?

    rows = list.each_with_index.map do |k, i|
      s = @kinds[k]
      text = CGI.escapeHTML(s["text"].gsub("BUILD", @build))
      link = s["link"] && (site.config[s["link"]] || s["link"])
      text = %(<a href="#{link}" target="_blank" rel="noopener">#{text}</a>) if link
      %(<li id="source-#{i + 1}">#{text}</li>)
    end
    %(<section class="sources" aria-labelledby="sources"><h2 id="sources">Sources</h2><ol>#{rows.join}</ol></section>)
  end
end

Jekyll::Hooks.register(:site, :post_render, priority: :high) { |site| Sources.run(site) }
