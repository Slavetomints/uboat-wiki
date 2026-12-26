---
title: "War Correspondent"
data_id: "war-correspondent"
names: ["reporter", "journalist", "PK", "interview", "quiz", "article quality"]
---
{% assign s = site.data.rules.data.modifiers %}**War Correspondent** is an assignment modifier in *UBOAT* in which a reporter joins the crew for a patrol to write an article about the boat.

## On board

The correspondent has to be welcomed aboard before the boat can leave port. They do not sleep, eat or use the toilet like the crew does.

They work on the article on their own, but only while the boat is no deeper than {{ s.work_depth }} m and there is no alarm. For each hour of work there is a {{ s.ask_percent }}% chance that they go to the control room with a question for an officer.

## The article

Three things fill the progress bar of the article:

| Source | Fills the bar alone |
|---|---|
| Correct answers | {{ s.story_answers }} answers |
| Pay for reports sent during the patrol | <span class="cash">{{ s.story_reports | num }}</span> |
| [Reputation](/headquarters/) gained during the patrol | {{ s.story_points }} points |
{: .data}

The three are added together. The bar moves fastest at the start: the first correct answer alone fills {{ s.story_first }}% of it.

## Pay

The modifier pays <span class="cash">{{ s.story_pay | num }}</span> and {{ s.story_reputation }} reputation point when the patrol is completed. The code of this build pays this in full even if the bar is not full.

## Questions and answers

Each question is only asked once. A wrong answer has no effect on the bar, and neither has the reply that the information is classified.

<details class="spoilers"><summary>Spoilers</summary><div class="scroll"><table class="data"><thead><tr><th>Question</th><th>Correct answer</th><th>Wrong answers</th></tr></thead><tbody>{% for q in site.data.correspondent_quiz.data %}<tr><td>{{ q.question }}</td><td>{{ q.right }}</td><td>{% for w in q.wrong %}{{ w }}{% unless forloop.last %}<br><br>{% endunless %}{% endfor %}</td></tr>{% endfor %}</tbody></table></div></details>

The question about reduced engine power has a mistake in this build. It also shows the answers to the question about the electric motors, and the only answer that counts as correct is the one about the motors not needing air.
