# frozen_string_literal: true

# Real history, kept apart from the game's data.
# _history/ships/flower-class.md is added to the end of the page of that ship. Its text becomes the section History,
# and its `facts:` become the table under The game and history. The page /accuracy/ lists the facts of every page.
# Sources are named where they are used, with {% src key key %} in the text and `src:` in a fact. They are in _data/history_sources.yml.
module HistoryPages
  END_OF_PAGE = %r{</div></article>(?!.*</div></article>)}m

  class Generator < Jekyll::Generator
    def generate(site)
      root = File.join(site.source, "_history")
      list = Dir[File.join(root, "*", "*.md")].sort.map do |file|
        set, id = file.delete_prefix("#{root}/").delete_suffix(".md").split("/")
        doc = site.collections[set]&.docs&.find { |d| d.basename_without_ext == id }
        raise "_history/#{set}/#{id}.md has no page" unless doc

        raise "_history/#{set}/#{id}.md has no front matter" unless File.read(file) =~ /\A---\n(.*?)^---\n(.*)\z/m

        head, body = (YAML.safe_load($1) || {}), $2
        (head["facts"] || []).each { |f| check(f, "#{set}/#{id}") }
        { "set" => set, "id" => id, "title" => doc.data["title"], "data_id" => doc.data["data_id"], "url" => doc.url, "facts" => head["facts"] || [], "sunk" => head["sunk"], "body" => body, "doc" => doc }
      end
      site.data["history_pages"] = list
    end

    def check(fact, name)
      missing = %w[what game real same src].reject { |k| fact.key?(k) }
      raise "_history/#{name}.md: a fact lacks #{missing.join(', ')}" if missing.any?
      raise "_history/#{name}.md: same has to be yes, partly, no or unclear" unless %w[yes partly no unclear].include?(fact["same"])
    end
  end

  def self.run(site, payload)
    site.data["history_pages"].each do |h|
      page = Jekyll::PageWithoutAFile.new(site, site.source, "", "history-#{h['set']}-#{h['id']}.md")
      page.content = "#{h['body']}\n\n{% include game-and-history.html %}\n"
      page.data.merge!("layout" => nil, "history" => h.except("doc", "body"), "data_id" => h["doc"].data["data_id"])
      Jekyll::Renderer.new(site, page, payload).tap { |r| page.output = r.run }
      html = (h["body"].strip.empty? ? "" : "<h2>History</h2>\n") + page.output
      out = h["doc"].output
      h["doc"].output = out.include?("<!--history-->") ? out.sub("<!--history-->") { html } : out.sub(END_OF_PAGE) { "#{html}#{$&}" }
    end
  end

  class Cite < Liquid::Tag
    def initialize(tag, text, tokens)
      super
      @keys = text.split
    end

    def render(_context) = "<!--src:#{@keys.join(' ')}-->"
  end

  module Filters
    # The game's side of a fact can hold Liquid, so that its numbers come from the data files
    def fill(text) = Liquid::Template.parse(text.to_s).render!(@context, strict_filters: true)
  end
end

Liquid::Template.register_tag("src", HistoryPages::Cite)
Liquid::Template.register_filter(HistoryPages::Filters)
Jekyll::Hooks.register(:site, :post_render, priority: :high) { |site, payload| HistoryPages.run(site, payload) }
