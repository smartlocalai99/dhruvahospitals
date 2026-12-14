# Doctor review checklist for health articles

Each article shows **Clinical reviewer: Dr. ___, [date]** and adds `reviewedBy` to its structured data only after `reviewedOn` is set. Set it only once the doctor has actually read the article and approved it (or sent corrections, which go in first).

**How to mark an article reviewed:** in the article's entry in `lib/blog/<file>.js`, add `reviewedOn: 'YYYY-MM-DD'` (the date the doctor approved it). If a doctor approves every article in a file, set `reviewedOn` once in that file's `base` object instead.

**Doctor's note (optional):** add `doctorNote: '…'` with a line or two in the doctor's own words, for example what they tell families in clinic about this. It appears with their name and photo link once `reviewedOn` is set. Use only text the doctor wrote or approved.

Do not change `publishedOn`. Change `updatedOn` only when the article's text changes.

## Dr. S Mounika Reddy (30 articles)

- [ ] Early signs of pregnancy and when to take a pregnancy test: https://www.dhruvahospitals.com/blog/early-signs-of-pregnancy (`lib/blog/pregnancy.js`)
- [ ] Pregnancy check-ups: how often and what happens at each visit: https://www.dhruvahospitals.com/blog/antenatal-check-up-schedule (`lib/blog/pregnancy.js`)
- [ ] Pregnancy scans: which ultrasound scans you need and when: https://www.dhruvahospitals.com/blog/pregnancy-scans-guide (`lib/blog/pregnancy.js`)
- [ ] What to eat in pregnancy: a simple Indian diet guide: https://www.dhruvahospitals.com/blog/pregnancy-diet-indian-foods (`lib/blog/pregnancy.js`)
- [ ] Sugar test in pregnancy (GDM test): when it is done and what the result means: https://www.dhruvahospitals.com/blog/gestational-diabetes-test-pregnancy (`lib/blog/pregnancy.js`)
- [ ] High BP in pregnancy and pre-eclampsia: warning signs to know: https://www.dhruvahospitals.com/blog/high-bp-in-pregnancy-pre-eclampsia (`lib/blog/pregnancy.js`)
- [ ] Anaemia in pregnancy: low haemoglobin, symptoms and treatment: https://www.dhruvahospitals.com/blog/anaemia-in-pregnancy (`lib/blog/pregnancy.js`)
- [ ] Normal delivery or C-section: which is better?: https://www.dhruvahospitals.com/blog/normal-delivery-vs-c-section (`lib/blog/pregnancy.js`)
- [ ] What is painless normal delivery? How an epidural works: https://www.dhruvahospitals.com/blog/painless-delivery-epidural (`lib/blog/pregnancy.js`)
- [ ] Signs of labour, when to come to hospital, and what to pack: https://www.dhruvahospitals.com/blog/signs-of-labour-hospital-bag (`lib/blog/pregnancy.js`)
- [ ] Bleeding or pain in early pregnancy: miscarriage and ectopic pregnancy signs: https://www.dhruvahospitals.com/blog/bleeding-in-early-pregnancy (`lib/blog/pregnancy.js`)
- [ ] Recovery after delivery: bleeding, stitches, mood and the 6-week check: https://www.dhruvahospitals.com/blog/recovery-after-delivery-postnatal-care (`lib/blog/pregnancy.js`)
- [ ] What is PCOD? PCOD and PCOS symptoms, tests and treatment: https://www.dhruvahospitals.com/blog/pcod-pcos-symptoms-treatment (`lib/blog/gynaecology.js`)
- [ ] Irregular periods: common causes and when to see a gynaecologist: https://www.dhruvahospitals.com/blog/irregular-periods-causes (`lib/blog/gynaecology.js`)
- [ ] Heavy periods: causes, tests and treatment options: https://www.dhruvahospitals.com/blog/heavy-periods-causes-treatment (`lib/blog/gynaecology.js`)
- [ ] White discharge in females: what it is, causes and when to worry: https://www.dhruvahospitals.com/blog/white-discharge-vaginal-discharge (`lib/blog/gynaecology.js`)
- [ ] Fibroids in the uterus: symptoms and treatment options: https://www.dhruvahospitals.com/blog/fibroids-uterus-symptoms-treatment (`lib/blog/gynaecology.js`)
- [ ] Ovarian cysts: symptoms, scans and when surgery is needed: https://www.dhruvahospitals.com/blog/ovarian-cyst-symptoms-treatment (`lib/blog/gynaecology.js`)
- [ ] Hysterectomy (removal of the uterus): reasons, laparoscopic surgery and recovery: https://www.dhruvahospitals.com/blog/hysterectomy-recovery-laparoscopic (`lib/blog/gynaecology.js`)
- [ ] Menopause: symptoms, treatment and why bleeding after menopause needs a check: https://www.dhruvahospitals.com/blog/menopause-symptoms-bleeding-after-menopause (`lib/blog/gynaecology.js`)
- [ ] Pap smear and cervical cancer screening: who needs it and how often: https://www.dhruvahospitals.com/blog/pap-smear-cervical-cancer-screening (`lib/blog/gynaecology.js`)
- [ ] Family planning: contraception options after marriage and after delivery: https://www.dhruvahospitals.com/blog/contraception-options-family-planning (`lib/blog/gynaecology.js`)
- [ ] Choosing a gynaecologist in Kadapa: what to look for: https://www.dhruvahospitals.com/blog/choosing-a-gynaecologist-kadapa (`lib/blog/gynaecology.js`)
- [ ] Test tube baby (IVF) in Kadapa: how it works, step by step: https://www.dhruvahospitals.com/blog/test-tube-baby-ivf-kadapa (`lib/blog/fertility.js`)
- [ ] When to see a fertility doctor: trying for a baby without success: https://www.dhruvahospitals.com/blog/when-to-see-fertility-specialist (`lib/blog/fertility.js`)
- [ ] How is semen analysis done? Preparation, the test and your report: https://www.dhruvahospitals.com/blog/semen-analysis-test (`lib/blog/fertility.js`)
- [ ] IUI treatment: who it suits, the procedure and what to expect: https://www.dhruvahospitals.com/blog/iui-treatment (`lib/blog/fertility.js`)
- [ ] IVF or ICSI: what is the difference and which one do you need?: https://www.dhruvahospitals.com/blog/ivf-vs-icsi (`lib/blog/fertility.js`)
- [ ] Choosing an IVF or fertility centre in Andhra Pradesh: questions to ask: https://www.dhruvahospitals.com/blog/choosing-ivf-centre-andhra-pradesh (`lib/blog/fertility.js`)
- [ ] Male infertility: causes, tests and treatment: https://www.dhruvahospitals.com/blog/male-infertility-causes-tests (`lib/blog/fertility.js`)

## Dr. Sudarshan Reddy K (13 articles)

- [ ] Jaundice in newborn babies: when it is normal and when to worry: https://www.dhruvahospitals.com/blog/newborn-jaundice (`lib/blog/newborn.js`)
- [ ] Breastfeeding in the first few days: colostrum, how often to feed and getting help: https://www.dhruvahospitals.com/blog/breastfeeding-first-days (`lib/blog/newborn.js`)
- [ ] Baby vaccination schedule in India: the national immunisation chart: https://www.dhruvahospitals.com/blog/baby-vaccination-schedule-india (`lib/blog/newborn.js`)
- [ ] Premature babies and NICU care: what parents should know: https://www.dhruvahospitals.com/blog/premature-baby-nicu-care (`lib/blog/newborn.js`)
- [ ] Danger signs in a newborn baby: when to go to hospital straight away: https://www.dhruvahospitals.com/blog/newborn-danger-signs (`lib/blog/newborn.js`)
- [ ] Caring for your newborn at home: bathing, cord care, sleep and warmth: https://www.dhruvahospitals.com/blog/newborn-care-at-home (`lib/blog/newborn.js`)
- [ ] Fever in children: home care and when to see a doctor: https://www.dhruvahospitals.com/blog/fever-in-children (`lib/blog/children.js`)
- [ ] Fits with fever (febrile seizures) in children: what to do: https://www.dhruvahospitals.com/blog/febrile-seizures-fits-with-fever (`lib/blog/children.js`)
- [ ] Loose motions and vomiting in children: ORS, zinc and danger signs: https://www.dhruvahospitals.com/blog/diarrhoea-vomiting-children-ors (`lib/blog/children.js`)
- [ ] Cough with fast breathing: signs of pneumonia in children: https://www.dhruvahospitals.com/blog/pneumonia-in-children-fast-breathing (`lib/blog/children.js`)
- [ ] Child development milestones and when to get a developmental assessment: https://www.dhruvahospitals.com/blog/child-development-milestones (`lib/blog/children.js`)
- [ ] When to take your baby or child to hospital: emergency signs: https://www.dhruvahospitals.com/blog/when-to-take-child-to-hospital (`lib/blog/children.js`)
- [ ] Choosing a paediatrician in Kadapa: what parents should check: https://www.dhruvahospitals.com/blog/choosing-a-paediatrician-kadapa (`lib/blog/children.js`)

## Dr. B Surya (4 articles)

- [ ] Sugar test results: normal, prediabetes and diabetes levels explained: https://www.dhruvahospitals.com/blog/diabetes-sugar-test-normal-levels (`lib/blog/general.js`)
- [ ] Dengue fever: symptoms, warning signs and when to go to hospital: https://www.dhruvahospitals.com/blog/dengue-fever-warning-signs (`lib/blog/general.js`)
- [ ] When to see a general physician, and when to go to emergency: https://www.dhruvahospitals.com/blog/general-physician-kadapa-when-to-see (`lib/blog/general.js`)
- [ ] Blood tests: common tests, fasting rules and how to prepare: https://www.dhruvahospitals.com/blog/blood-tests-preparation-health-check (`lib/blog/general.js`)

## Dr. M Vinay Kumar (1 articles)

- [ ] Gallbladder stones: symptoms, tests and laparoscopic surgery: https://www.dhruvahospitals.com/blog/gallstones-laparoscopic-surgery (`lib/blog/general.js`)

## No profiled doctor yet (eye and orthopaedic articles) (2 articles)

These articles have no reviewer until Dr. Vasanta Kumari and Dr. B Someshwar Reddy have full profile pages (bio, photo). Then set `doctor:` to their slug and follow the steps above.

- [ ] Knee pain and arthritis: causes, home care and treatment: https://www.dhruvahospitals.com/blog/knee-pain-arthritis (`lib/blog/general.js`)
- [ ] Cataract, glaucoma and diabetic eye checks: when to see an eye doctor: https://www.dhruvahospitals.com/blog/cataract-diabetic-eye-check (`lib/blog/general.js`)
