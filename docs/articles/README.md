# Articles

Original articles for the website, following [../CONTENT_CALENDAR.md](../CONTENT_CALENDAR.md).
One file per article: front matter (day, slot, title, Hindi title, slug, keyword, description,
topic, weeks, status, and `updated` once refreshed), then the English text, then the Hindi text.

- `topic`: one of `garbh-sanskar`, `trimesters`, `food`, `body`, `baby`, `safety`, `mind`,
  `stories` (see `TOPICS` in `site/lib.mjs`). It groups the article on /start-here/ and picks its
  "Read next" links.
- `weeks`: pregnancy weeks the article suits, like `16-28` (leave out for stories). The article is
  then listed on those /pregnancy-week/ pages.
- `updated`: `YYYY-MM-DD` when an article has been refreshed. It shows "Updated" on the page and
  in the sitemap. Never change `slug`, `day` or `slot` when refreshing.

Each article gets an English page (/articles/<slug>/) and a Hindi page (/hi/articles/<slug>/),
linked to each other for search engines. After writing articles, run `npm run og` to draw their
share images (public/og/<slug>.jpg) and commit them.

**Weekly refresh (Sundays):** pick one published article older than 4 weeks, check its facts against
the cited sources, add one useful FAQ or section in both languages, fix anything out of date, set
`updated:` to today, and note it in the commit message ("Refresh: <slug>").

Status values: `draft` → `draft (needs doctor review)` → `reviewed by Dr. ___` → `published`.

| Day | Slot | File                                                                                                 | Status                              |
| --- | ---- | ---------------------------------------------------------------------------------------------------- | ----------------------------------- |
| 1   | A    | [day-01a-what-is-garbh-sanskar.md](day-01a-what-is-garbh-sanskar.md)                                 | draft, needs doctor review          |
| 1   | B    | [day-01b-our-story.md](day-01b-our-story.md)                                                         | ready (OUR_STORY.md)                |
| 2   | A    | [day-02a-pregnancy-week-by-week.md](day-02a-pregnancy-week-by-week.md)                               | draft, needs doctor review          |
| 2   | B    | [day-02b-abhimanyu-story.md](day-02b-abhimanyu-story.md)                                             | draft                               |
| 3   | A    | [day-03a-first-trimester.md](day-03a-first-trimester.md)                                             | draft, needs doctor review          |
| 3   | B    | [day-03b-five-minute-calm.md](day-03b-five-minute-calm.md)                                           | draft, needs doctor review          |
| 4   | A    | [day-04a-morning-sickness.md](day-04a-morning-sickness.md)                                           | draft, needs doctor review          |
| 4   | B    | [day-04b-gita-2-47-for-mothers.md](day-04b-gita-2-47-for-mothers.md)                                 | draft                               |
| 5   | A    | [day-05a-iron-folic-acid.md](day-05a-iron-folic-acid.md)                                             | draft, needs doctor review          |
| 5   | B    | [day-05b-talking-to-baby.md](day-05b-talking-to-baby.md)                                             | draft                               |
| 6   | A    | [day-06a-indian-pregnancy-diet.md](day-06a-indian-pregnancy-diet.md)                                 | draft, needs doctor review          |
| 6   | B    | [day-06b-dhruva-story.md](day-06b-dhruva-story.md)                                                   | draft                               |
| 7   | A    | [day-07a-danger-signs.md](day-07a-danger-signs.md)                                                   | draft, needs doctor review          |
| 7   | B    | [day-07b-haryanvi-lok-geet.md](day-07b-haryanvi-lok-geet.md)                                         | draft                               |
| 8   | A    | [day-08a-second-trimester.md](day-08a-second-trimester.md)                                           | draft, needs doctor review          |
| 8   | B    | [day-08b-garbh-sanskar-ragas.md](day-08b-garbh-sanskar-ragas.md)                                     | draft                               |
| 9   | A    | [day-09a-antenatal-checkup-schedule.md](day-09a-antenatal-checkup-schedule.md)                       | draft, needs doctor review          |
| 9   | B    | [day-09b-prahlad-story.md](day-09b-prahlad-story.md)                                                 | draft                               |
| 10  | A    | [day-10a-sleep-position-in-pregnancy.md](day-10a-sleep-position-in-pregnancy.md)                     | draft, needs doctor review          |
| 10  | B    | [day-10b-shlokas-for-pregnancy.md](day-10b-shlokas-for-pregnancy.md)                                 | draft                               |
| 11  | A    | [day-11a-water-intake-in-pregnancy.md](day-11a-water-intake-in-pregnancy.md)                         | draft, needs doctor review          |
| 11  | B    | [day-11b-teej-in-pregnancy.md](day-11b-teej-in-pregnancy.md)                                         | draft                               |
| 12  | A    | [day-12a-exercise-during-pregnancy.md](day-12a-exercise-during-pregnancy.md)                         | draft, needs doctor review          |
| 12  | B    | [day-12b-krishna-butter-story.md](day-12b-krishna-butter-story.md)                                   | draft                               |
| 13  | A    | [day-13a-baby-first-kicks.md](day-13a-baby-first-kicks.md)                                           | draft, needs doctor review          |
| 13  | B    | [day-13b-kick-counting.md](day-13b-kick-counting.md)                                                 | draft, needs doctor review          |
| 14  | A    | [day-14a-back-pain-in-pregnancy.md](day-14a-back-pain-in-pregnancy.md)                               | draft, needs doctor review          |
| 14  | B    | [day-14b-patience-in-pregnancy.md](day-14b-patience-in-pregnancy.md)                                 | draft                               |
| 15  | A    | [day-15a-pregnancy-care-in-winter.md](day-15a-pregnancy-care-in-winter.md)                           | draft, needs doctor review          |
| 15  | B    | [day-15b-sanjhi-haryanvi-art.md](day-15b-sanjhi-haryanvi-art.md)                                     | draft                               |
| 16  | A    | [day-16a-anxiety-and-mood-swings-in-pregnancy.md](day-16a-anxiety-and-mood-swings-in-pregnancy.md)   | draft, needs doctor review          |
| 16  | B    | [day-16b-letters-to-unborn-baby.md](day-16b-letters-to-unborn-baby.md)                               | draft                               |
| 17  | A    | [day-17a-gestational-diabetes-glucose-test.md](day-17a-gestational-diabetes-glucose-test.md)         | draft, needs doctor review          |
| 17  | B    | [day-17b-savitri-story.md](day-17b-savitri-story.md)                                                 | draft                               |
| 18  | A    | [day-18a-blood-pressure-in-pregnancy.md](day-18a-blood-pressure-in-pregnancy.md)                     | draft, needs doctor review          |
| 18  | B    | [day-18b-puzzles-for-pregnant-women.md](day-18b-puzzles-for-pregnant-women.md)                       | draft                               |
| 19  | A    | [day-19a-third-trimester.md](day-19a-third-trimester.md)                                             | draft, needs doctor review          |
| 19  | B    | [day-19b-godh-bharai.md](day-19b-godh-bharai.md)                                                     | draft                               |
| 20  | A    | [day-20a-hospital-bag-checklist.md](day-20a-hospital-bag-checklist.md)                               | draft, needs doctor review          |
| 20  | B    | [day-20b-loriyan-lullabies.md](day-20b-loriyan-lullabies.md)                                         | draft                               |
| 21  | A    | [day-21a-signs-of-labour.md](day-21a-signs-of-labour.md)                                             | draft, needs doctor review          |
| 21  | B    | [day-21b-husband-role-in-pregnancy.md](day-21b-husband-role-in-pregnancy.md)                         | draft                               |
| 22  | A    | [day-22a-ghee-in-pregnancy.md](day-22a-ghee-in-pregnancy.md)                                         | draft, needs doctor review          |
| 22  | B    | [day-22b-kalpana-chawla-story.md](day-22b-kalpana-chawla-story.md)                                   | draft                               |
| 23  | A    | [day-23a-swelling-in-feet.md](day-23a-swelling-in-feet.md)                                           | draft, needs doctor review          |
| 23  | B    | [day-23b-mantra-chanting-in-pregnancy.md](day-23b-mantra-chanting-in-pregnancy.md)                   | draft                               |
| 24  | A    | [day-24a-travel-during-pregnancy.md](day-24a-travel-during-pregnancy.md)                             | draft, needs doctor review          |
| 24  | B    | [day-24b-phogat-sisters-story.md](day-24b-phogat-sisters-story.md)                                   | draft                               |
| 25  | A    | [day-25a-screen-time-and-sleep.md](day-25a-screen-time-and-sleep.md)                                 | draft, needs doctor review          |
| 25  | B    | [day-25b-gratitude-practice.md](day-25b-gratitude-practice.md)                                       | draft                               |
| 26  | A    | [day-26a-government-schemes-for-pregnant-women.md](day-26a-government-schemes-for-pregnant-women.md) | draft, check latest scheme rules    |
| 26  | B    | [day-26b-ramanujan-story.md](day-26b-ramanujan-story.md)                                             | draft                               |
| 27  | A    | [day-27a-normal-delivery-vs-c-section.md](day-27a-normal-delivery-vs-c-section.md)                   | draft, needs doctor review          |
| 27  | B    | [day-27b-bhramari-pranayama.md](day-27b-bhramari-pranayama.md)                                       | draft                               |
| 28  | A    | [day-28a-breastfeeding-tips.md](day-28a-breastfeeding-tips.md)                                       | draft, needs doctor review          |
| 28  | B    | [day-28b-panchatantra-stories.md](day-28b-panchatantra-stories.md)                                   | draft                               |
| 29  | A    | [day-29a-sawa-mahina-postpartum-care.md](day-29a-sawa-mahina-postpartum-care.md)                     | draft, needs doctor review          |
| 29  | B    | [day-29b-kevat-and-ram.md](day-29b-kevat-and-ram.md)                                                 | draft                               |
| 30  | A    | [day-30a-pregnancy-app-privacy.md](day-30a-pregnancy-app-privacy.md)                                 | draft                               |
| 30  | B    | [day-30b-30-days-of-wombtales.md](day-30b-30-days-of-wombtales.md)                                   | draft                               |
| 31  | A    | [day-31a-acidity-in-pregnancy.md](day-31a-acidity-in-pregnancy.md)                                   | draft, needs doctor review          |
| 31  | B    | [day-31b-mary-kom-story.md](day-31b-mary-kom-story.md)                                               | draft                               |
| 32  | A    | [day-32a-leg-cramps-at-night.md](day-32a-leg-cramps-at-night.md)                                     | draft, needs doctor review          |
| 32  | B    | [day-32b-lohri-in-pregnancy.md](day-32b-lohri-in-pregnancy.md)                                       | draft, check this year's Lohri date |
| 33  | A    | [day-33a-constipation-in-pregnancy.md](day-33a-constipation-in-pregnancy.md)                         | draft, needs doctor review          |
| 33  | B    | [day-33b-savitribai-phule-story.md](day-33b-savitribai-phule-story.md)                               | draft                               |
| 34  | A    | [day-34a-protein-for-vegetarian-pregnancy.md](day-34a-protein-for-vegetarian-pregnancy.md)           | draft, needs doctor review          |
| 34  | B    | [day-34b-apj-abdul-kalam-story.md](day-34b-apj-abdul-kalam-story.md)                                 | draft                               |
| 35  | A    | [day-35a-stretch-marks-in-pregnancy.md](day-35a-stretch-marks-in-pregnancy.md)                       | draft, needs doctor review          |
| 35  | B    | [day-35b-hanuman-chalisa-in-pregnancy.md](day-35b-hanuman-chalisa-in-pregnancy.md)                   | draft                               |
| 36  | A    | [day-36a-headache-in-pregnancy.md](day-36a-headache-in-pregnancy.md)                                 | draft, needs doctor review          |
| 36  | B    | [day-36b-shabari-story.md](day-36b-shabari-story.md)                                                 | draft                               |
| 37  | A    | [day-37a-dry-fruits-in-pregnancy.md](day-37a-dry-fruits-in-pregnancy.md)                             | draft, needs doctor review          |
| 37  | B    | [day-37b-ganesha-kartikeya-story.md](day-37b-ganesha-kartikeya-story.md)                             | draft                               |
| 38  | A    | [day-38a-weight-gain-in-pregnancy.md](day-38a-weight-gain-in-pregnancy.md)                           | draft, needs doctor review          |
| 38  | B    | [day-38b-krishna-sudama-story.md](day-38b-krishna-sudama-story.md)                                   | draft                               |
| 39  | A    | [day-39a-frequent-urination-in-pregnancy.md](day-39a-frequent-urination-in-pregnancy.md)             | draft, needs doctor review          |
| 39  | B    | [day-39b-ram-and-the-squirrel-story.md](day-39b-ram-and-the-squirrel-story.md)                       | draft                               |
| 40  | A    | [day-40a-coconut-water-in-pregnancy.md](day-40a-coconut-water-in-pregnancy.md)                       | draft, needs doctor review          |
| 40  | B    | [day-40b-gargi-vachaknavi-story.md](day-40b-gargi-vachaknavi-story.md)                               | draft                               |
| 41  | A    | [day-41a-breathlessness-in-pregnancy.md](day-41a-breathlessness-in-pregnancy.md)                     | draft, needs doctor review          |
| 41  | B    | [day-41b-cv-raman-story.md](day-41b-cv-raman-story.md)                                               | draft                               |
| 42  | A    | [day-42a-itching-in-pregnancy.md](day-42a-itching-in-pregnancy.md)                                   | draft, needs doctor review          |
| 42  | B    | [day-42b-neeraj-chopra-story.md](day-42b-neeraj-chopra-story.md)                                     | draft                               |
| 43  | A    | [day-43a-white-discharge-in-pregnancy.md](day-43a-white-discharge-in-pregnancy.md)                   | draft, needs doctor review          |
| 43  | B    | [day-43b-sardar-patel-story.md](day-43b-sardar-patel-story.md)                                       | draft                               |
| 44  | A    | [day-44a-bleeding-gums-in-pregnancy.md](day-44a-bleeding-gums-in-pregnancy.md)                       | draft, needs doctor review          |
| 44  | B    | [day-44b-bhagirath-ganga-story.md](day-44b-bhagirath-ganga-story.md)                                 | draft                               |
| 45  | A    | [day-45a-dizziness-in-pregnancy.md](day-45a-dizziness-in-pregnancy.md)                               | draft, needs doctor review          |
| 45  | B    | [day-45b-govardhan-story.md](day-45b-govardhan-story.md)                                             | draft                               |
| 46  | A    | [day-46a-calcium-in-pregnancy.md](day-46a-calcium-in-pregnancy.md)                                   | draft, needs doctor review          |
| 46  | B    | [day-46b-lav-kush-story.md](day-46b-lav-kush-story.md)                                               | draft                               |
| 47  | A    | [day-47a-foods-to-avoid-in-pregnancy.md](day-47a-foods-to-avoid-in-pregnancy.md)                     | draft, needs doctor review          |
| 47  | B    | [day-47b-saina-nehwal-story.md](day-47b-saina-nehwal-story.md)                                       | draft                               |
| 48  | A    | [day-48a-c-section-recovery.md](day-48a-c-section-recovery.md)                                       | draft, needs doctor review          |
| 48  | B    | [day-48b-sakshi-malik-story.md](day-48b-sakshi-malik-story.md)                                       | draft                               |
| 49  | A    | [day-49a-newborn-care-first-week.md](day-49a-newborn-care-first-week.md)                             | draft, needs doctor review          |
| 49  | B    | [day-49b-bachendri-pal-story.md](day-49b-bachendri-pal-story.md)                                     | draft                               |
