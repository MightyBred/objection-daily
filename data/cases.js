/*
 * Objection! case bank.
 *
 * Every scenario is fictional and original. Rules cited are the U.S. Federal
 * Rules of Evidence (FRE). Mock trial leagues and states modify these rules.
 *
 * Case shape:
 *   id        unique string
 *   diff      0 = easy, 1 = medium, 2 = hard
 *   setting   one or two sentences of context
 *   lines     [speaker, text] where speaker is "Q", "A" or "C" (counsel speaks)
 *   answer    key from OBJECTIONS, or "none" when nothing is wrong
 *   alt       (optional) another objection that is also sustainable but weaker
 *   why       explanation shown after the case
 *   cite      rule citation(s)
 *   traps     (optional) custom "overruled" explanations for tempting wrong picks
 */
window.OBJECTIONS = {
  hearsay: {
    label: 'Hearsay',
    cite: 'FRE 801-802',
    when: 'a witness repeats an out-of-court statement to prove that what it said is true.'
  },
  relevance: {
    label: 'Relevance',
    cite: 'FRE 401-402',
    when: 'the testimony does not make any fact that matters to the case more or less likely.'
  },
  leading: {
    label: 'Leading',
    cite: 'FRE 611(c)',
    when: 'on direct examination, the question suggests the answer the lawyer wants.'
  },
  personal: {
    label: 'Speculation / no personal knowledge',
    cite: 'FRE 602',
    when: 'the witness is guessing or reporting something they did not personally perceive.'
  },
  opinion: {
    label: 'Improper lay opinion',
    cite: 'FRE 701-702',
    when: 'a non-expert gives an opinion that depends on specialized knowledge.'
  },
  character: {
    label: 'Improper character evidence',
    cite: 'FRE 404',
    when: "a person's character or past acts are used to suggest they acted the same way this time."
  },
  foundation: {
    label: 'Lack of foundation / authentication',
    cite: 'FRE 901',
    when: 'the lawyer has not shown that an exhibit is what it is claimed to be, or that the witness can speak to it.'
  },
  argumentative: {
    label: 'Argumentative',
    cite: 'FRE 611(a)',
    when: 'the question argues with the witness or makes a speech instead of asking for facts.'
  },
  asked: {
    label: 'Asked and answered',
    cite: 'FRE 611(a)',
    when: 'the same question has already been put to the witness and answered.'
  },
  compound: {
    label: 'Compound question',
    cite: 'FRE 611(a)',
    when: 'a single question bundles two or more questions together.'
  },
  prejudice: {
    label: 'Unfair prejudice',
    cite: 'FRE 403',
    when: 'the evidence may be relevant, but the risk that it inflames or misleads the jury substantially outweighs its value.'
  },
  none: {
    label: 'No valid objection',
    cite: '',
    when: 'nothing is wrong. The testimony or question is proper and you should stay seated.'
  }
};

window.CASES = [
  /* ------------------------------ EASY ------------------------------ */
  {
    id: 'e01', diff: 0,
    setting: 'State v. Ruiz, a burglary trial. The prosecutor is questioning a neighbor.',
    lines: [
      ['Q', 'What did you learn about that night?'],
      ['A', 'A man at the bus stop told me he saw Mr. Ruiz climbing through the window.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: "The man at the bus stop is not in court. His statement is being repeated to prove that Ruiz climbed through the window, which is exactly what hearsay is. The neighbor also did not see it herself, so a personal-knowledge objection would work too, but hearsay is the cleanest ground.",
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'e02', diff: 0,
    setting: "Harper v. Delta Freight, a truck collision case. Harper's own lawyer is questioning her on direct examination.",
    lines: [
      ['Q', 'You were stopped at the red light when the truck hit you from behind, weren\'t you?']
    ],
    answer: 'leading',
    why: "On direct, a lawyer may not put the answer in the witness's mouth. The proper question is open: 'What were you doing when the truck hit you?'",
    cite: 'FRE 611(c)',
    traps: {
      compound: "The question packs in a couple of facts, but it asks one thing. The real problem is that it tells the witness what to say."
    }
  },
  {
    id: 'e03', diff: 0,
    setting: 'State v. Okafor, a drunk-driving trial. The prosecutor is questioning the arresting officer.',
    lines: [
      ['Q', 'Officer, how many grandchildren do you have?']
    ],
    answer: 'relevance',
    why: "The officer's family has nothing to do with whether the defendant was impaired. Evidence must make a fact that matters more or less likely to be admissible.",
    cite: 'FRE 401-402'
  },
  {
    id: 'e04', diff: 0,
    setting: 'Vega v. Lakeside Apartments, a slip-and-fall case. The plaintiff\'s lawyer is questioning a tenant who never spoke to the manager that day.',
    lines: [
      ['Q', 'Why did the manager leave the spill on the stairs?'],
      ['A', 'I assume he was too lazy to call the cleaners, probably.']
    ],
    answer: 'personal',
    why: "The tenant is guessing about the manager's reasons. A witness may testify only to what they personally perceived.",
    cite: 'FRE 602'
  },
  {
    id: 'e05', diff: 0,
    setting: 'State v. Dunn, an assault trial. The defense lawyer is cross-examining the alleged victim.',
    lines: [
      ['Q', 'What color was the jacket?'],
      ['A', 'Gray.'],
      ['Q', 'Okay. And what color was the jacket?'],
      ['A', 'Gray, like I said.'],
      ['Q', 'So, once more, what color was that jacket?']
    ],
    answer: 'asked',
    why: "The witness has answered this question twice. Repeating it a third time only harasses the witness and wastes the jury's time.",
    cite: 'FRE 611(a)',
    traps: {
      argumentative: "The tone is pushy, but the question is still a genuine request for a fact. The problem is that it has already been answered twice."
    }
  },
  {
    id: 'e06', diff: 0,
    setting: "State v. Moore, a fraud trial. The defense lawyer is cross-examining the bank's lead investigator.",
    lines: [
      ['Q', "You call that an investigation? You really expect this jury to swallow that?"]
    ],
    answer: 'argumentative',
    why: "The lawyer is arguing with the witness and making a speech for the jury. A question must seek a fact, and the arguing belongs in closing.",
    cite: 'FRE 611(a)'
  },
  {
    id: 'e07', diff: 0,
    setting: 'State v. Lin, a vandalism trial. The prosecutor is questioning a security guard.',
    lines: [
      ['Q', 'Did you see the defendant spray-paint the wall, and did you also see him throw the can into the dumpster?']
    ],
    answer: 'compound',
    why: "That is two questions in one. If the guard answers 'yes' or 'no,' no one knows which part is being answered. Each fact needs its own question.",
    cite: 'FRE 611(a)'
  },
  {
    id: 'e08', diff: 0,
    setting: "State v. Hale, an assault trial. The prosecutor is questioning Hale's former coworker. The defense has not offered any character evidence.",
    lines: [
      ['Q', 'In your experience, is Mr. Hale a violent man?']
    ],
    answer: 'character',
    why: "The prosecution cannot use the defendant's character to suggest he acted in line with it on this occasion. Only the defendant may open that door first.",
    cite: 'FRE 404(a)(1)',
    traps: {
      relevance: "Character feels relevant to an assault charge, which is exactly why the rules have a specific bar on using it to show the defendant acted in line with his character."
    }
  },
  {
    id: 'e09', diff: 0,
    setting: 'State v. Ames, a homicide trial. The prosecutor is questioning a bystander who walked up after the shooting. She is not an expert.',
    lines: [
      ['Q', 'From the shape of the wound, what caliber bullet caused it?']
    ],
    answer: 'opinion',
    why: "Identifying a caliber from a wound requires specialized training. A lay witness may give opinions only if they rest on ordinary perception and not on scientific or technical knowledge.",
    cite: 'FRE 701-702'
  },
  {
    id: 'e10', diff: 0,
    setting: 'Rivera v. Bright Co., a wrongful-termination case. No witness has yet testified about the messages.',
    lines: [
      ['C', 'Your Honor, plaintiff offers Exhibit 4, a printed set of text messages, into evidence.']
    ],
    answer: 'foundation',
    why: "Before an exhibit comes in, someone must testify that it is what the lawyer says it is. No witness has identified these messages or said where they came from.",
    cite: 'FRE 901(a)'
  },

  /* ----------------------------- MEDIUM ----------------------------- */
  {
    id: 'm01', diff: 1,
    setting: "State v. Pike, a robbery trial. The defense lawyer is cross-examining the prosecution's eyewitness.",
    lines: [
      ['Q', 'You never actually saw a gun in his hand, did you?']
    ],
    answer: 'none',
    why: "Leading questions are the normal tool of cross-examination. The rule limits them on direct, not on cross.",
    cite: 'FRE 611(c)',
    traps: {
      leading: "Leading is the instinct, but cross-examination is where leading questions belong. The rule restricts them on direct."
    }
  },
  {
    id: 'm02', diff: 1,
    setting: "Chen v. Marlowe Dental, a malpractice case. Chen's lawyer is beginning direct examination of her client.",
    lines: [
      ['Q', "You're thirty-four years old and live in Tulsa, correct?"]
    ],
    answer: 'none',
    why: "Leading questions are allowed on preliminary matters like name, age, and residence. It saves everyone time on facts nobody disputes.",
    cite: 'FRE 611(c)',
    traps: {
      leading: "It is a leading question, but the rule allows leading on preliminary, undisputed background matters."
    }
  },
  {
    id: 'm03', diff: 1,
    setting: "State v. Boyd, an embezzlement trial. The prosecutor is questioning the defendant's business partner.",
    lines: [
      ['Q', 'Did Mr. Boyd ever say anything to you about the missing funds?'],
      ['A', "Yes. He said, 'I moved the money to my own account, and I'm not putting it back.'"]
    ],
    answer: 'none',
    why: "A statement by the defendant that is offered against him is not hearsay. The rules define it as non-hearsay when the opposing party made it.",
    cite: 'FRE 801(d)(2)(A)',
    traps: {
      hearsay: "It is an out-of-court statement, but the rules say a statement made by the opposing party and offered against that party is not hearsay at all."
    }
  },
  {
    id: 'm04', diff: 1,
    setting: "Dobbs v. Keller, a car accident case. The passenger in Keller's car testified earlier that Keller never mentioned the brakes.",
    lines: [
      ['Q', 'Did Mr. Keller know his brakes were failing?'],
      ['A', 'Definitely. He knew. He was just hoping to make it home.']
    ],
    answer: 'personal',
    why: "The passenger has already said Keller never mentioned the brakes. Her claim about what Keller knew and hoped is a guess about his mind, not something she perceived.",
    cite: 'FRE 602',
    traps: {
      opinion: "Lay opinions are allowed when they rest on what the witness perceived. Here there is nothing she perceived to base the opinion on, which makes it speculation."
    }
  },
  {
    id: 'm05', diff: 1,
    setting: "State v. Reese, a child-neglect trial. The prosecutor is questioning a neighbor who is not a doctor.",
    lines: [
      ['Q', "Did you form an opinion about the child's mental health?"],
      ['A', "Yes. He's clearly suffering from clinical depression and an anxiety disorder."]
    ],
    answer: 'opinion',
    why: "A neighbor may describe what she saw, such as that the boy seemed withdrawn. A medical diagnosis requires expert qualification.",
    cite: 'FRE 701-702'
  },
  {
    id: 'm06', diff: 1,
    setting: 'Walsh Logistics v. Tran, a contract dispute over late deliveries. The defense lawyer is questioning the plaintiff\'s CEO.',
    lines: [
      ['Q', 'Isn\'t it true that you were arrested for drunk driving twelve years ago?']
    ],
    answer: 'relevance', alt: 'character',
    why: "A decade-old DUI arrest has no bearing on late deliveries. It is also a weak attempt to attack the CEO's character, and it does not reflect on truthfulness. Relevance is the cleanest ground.",
    cite: 'FRE 401-402, 404'
  },
  {
    id: 'm07', diff: 1,
    setting: 'Green v. Pacific Chemical, an environmental suit. The plaintiff\'s lawyer is questioning a resident who lives near the creek.',
    lines: [
      ['Q', "What do you know about the company's dumping?"],
      ['A', 'The Daily Courier ran a story saying the company dumped solvents into the creek for years.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: "The newspaper's claim is an out-of-court statement offered to prove the dumping happened. The resident did not see it, so a personal-knowledge objection also works, but hearsay is the clearest.",
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'm08', diff: 1,
    setting: 'Nash v. Ortiz, a car accident case. The plaintiff\'s lawyer is questioning a woman who watched the crash from the sidewalk.',
    lines: [
      ['Q', "How fast was Mr. Ortiz's car going?"],
      ['A', "I'd say about sixty. It was moving much faster than the rest of the traffic."]
    ],
    answer: 'none',
    why: "Ordinary witnesses may estimate speed. A lay opinion that rests on what the witness saw and that helps the jury is allowed.",
    cite: 'FRE 701',
    traps: {
      opinion: "Estimating speed from what you watched is the classic example of a permitted lay opinion. No special training is needed.",
      personal: "She watched the crash herself, so she has personal knowledge."
    }
  },
  {
    id: 'm09', diff: 1,
    setting: 'State v. Fox, an arson trial. The defense lawyer is questioning the fire marshal.',
    lines: [
      ['Q', "Did you test the point where the fire started for accelerants?"]
    ],
    answer: 'none',
    why: "Whether an accelerant was present goes to the heart of whether the fire was set on purpose. The question is relevant and the form is fine.",
    cite: 'FRE 401',
    traps: {
      relevance: "Relevance is easy to flag, but this question tests whether the fire was deliberately set, which is the contested issue in an arson trial."
    }
  },
  {
    id: 'm10', diff: 1,
    setting: 'Bell v. Quick Loans, a contract dispute. A lawyer is questioning a witness who has never seen the document.',
    lines: [
      ['Q', 'I am handing you Exhibit 9. Do you recognize it?'],
      ['A', "No. I've never seen this document before."],
      ['Q', 'Then tell the jury what it says and who wrote it.']
    ],
    answer: 'foundation', alt: 'personal',
    why: "The witness has just said she has never seen the document, so she cannot identify it or say who wrote it. No foundation has been laid. A personal-knowledge objection would also hold.",
    cite: 'FRE 901, 602'
  },

  {
    id: 'm11', diff: 1,
    setting: "Ellis v. Harbor Homes, a suit over a concealed foundation crack. The buyer's lawyer is questioning the buyer. The contractor who wrote the letter is not a witness.",
    lines: [
      ['Q', "What did the contractor's letter say about the foundation?"],
      ['A', 'It said the foundation was already cracked when the sellers listed the house.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: "The letter is an out-of-court statement by someone who is not testifying, offered to prove the crack existed before the sale. The contractor should testify, or the letter would need an exception to come in. The buyer also has no personal knowledge of the foundation's condition at listing.",
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'm12', diff: 1,
    setting: "State v. Wells, a theft trial. The prosecutor is questioning Wells's ex-girlfriend. The defense has not offered any character evidence.",
    lines: [
      ['Q', 'Has Mr. Wells ever stolen from you before?'],
      ['A', 'Yes, twice. He took cash from my purse.']
    ],
    answer: 'character',
    why: "Evidence of other wrongs cannot be used to show the defendant is the kind of person who steals and so probably did it this time. The prosecution would have to show a permitted purpose, such as motive or identity, and none is apparent.",
    cite: 'FRE 404(b)(1)',
    traps: {
      relevance: "Past thefts feel relevant to a theft charge, but that is exactly the propensity inference the rules forbid."
    }
  },

  /* ------------------------------ HARD ------------------------------ */
  {
    id: 'h01', diff: 2,
    setting: 'State v. Ward, a threats trial. The prosecutor is questioning Officer Diaz about a witness interview. Mrs. Chen is not testifying.',
    lines: [
      ['Q', 'What did Mrs. Chen tell you?'],
      ['A', "She said she heard Mr. Ward say, 'I'll make him pay.'"]
    ],
    answer: 'hearsay',
    why: "Ward's own words could come in against him, but the officer is repeating Mrs. Chen's statement, which is a separate out-of-court statement offered for its truth. Each layer of hearsay needs its own exception, and Mrs. Chen's statement has none here. She should testify herself.",
    cite: 'FRE 801, 802, 805',
    traps: {
      none: "Ward's own statement is admissible against him, but that is only the inner layer. The outer layer is Mrs. Chen telling the officer, and it is hearsay on its own."
    }
  },
  {
    id: 'h02', diff: 2,
    setting: "State v. Lowe, an arson trial. The prosecutor is questioning store owner Ms. Ito. Her actions that night matter to the timeline.",
    lines: [
      ['Q', 'Why did you lock the back door and move your car?'],
      ['A', 'A security officer called and told me someone had been seen near the building with a gas can.']
    ],
    answer: 'none',
    why: "The call is not offered to prove someone was near the building with a gas can. It is offered to explain why Ms. Ito acted as she did. A statement offered for its effect on the listener is not hearsay.",
    cite: 'FRE 801(c)(2)',
    traps: {
      hearsay: "It would be hearsay if offered to prove a man with a gas can was there. Here it explains Ms. Ito's own conduct, which is not an offer for truth."
    }
  },
  {
    id: 'h03', diff: 2,
    setting: 'Park v. Meridian Transit, a bus crash case. The plaintiff\'s lawyer is questioning a pedestrian who saw the crash seconds after it happened.',
    lines: [
      ['Q', 'What did the man on the corner shout as the bus hit the car?'],
      ['A', "He screamed, 'The bus ran the light!'"]
    ],
    answer: 'none',
    why: "A statement made while the speaker was under the stress of a startling event, or describing what he was seeing as it happened, falls within a hearsay exception. The excited utterance and present sense impression exceptions both fit.",
    cite: 'FRE 803(1), 803(2)',
    traps: {
      hearsay: "It is an out-of-court statement, but it was made in the moment of a shocking event, which is exactly what the excited-utterance exception covers.",
      personal: "The speaker was watching the event, and the pedestrian is testifying only to what she heard him say."
    }
  },
  {
    id: 'h04', diff: 2,
    setting: "Cole v. Ridgeway Foods, a food-poisoning claim. Cole's husband is testifying about the evening she got sick.",
    lines: [
      ['Q', 'What did your wife say when she came home from the restaurant?'],
      ['A', "She said, 'My stomach is killing me and I feel dizzy.'"]
    ],
    answer: 'none',
    why: "A statement about the speaker's own current physical sensations is covered by the exception for then-existing physical condition.",
    cite: 'FRE 803(3)',
    traps: {
      hearsay: "It is hearsay in form, but the rules specifically allow a statement of the speaker's then-existing physical condition, like pain or dizziness."
    }
  },
  {
    id: 'h05', diff: 2,
    setting: "State v. Grant, a conspiracy trial. The judge has just ruled that the prosecution's witness, the defendant's cousin, is hostile. The prosecutor continues on direct examination.",
    lines: [
      ['Q', "You were at the warehouse that night, weren't you?"]
    ],
    answer: 'none',
    why: "Leading questions are allowed on direct when the witness has been identified with an adverse party or declared hostile.",
    cite: 'FRE 611(c)(2)',
    traps: {
      leading: "Normally you would be right, but the judge has declared this witness hostile, which allows leading questions on direct."
    }
  },
  {
    id: 'h06', diff: 2,
    setting: "State v. Hale, an assault trial. A defense witness testified that Hale has a reputation for peacefulness. The prosecutor begins cross-examination and has a police report supporting the next question.",
    lines: [
      ['Q', 'Have you heard that Mr. Hale was arrested for punching a man outside a bar in 2022?']
    ],
    answer: 'none',
    why: "Once the defense offers a pertinent character trait, the prosecution may test the witness on cross with specific incidents using 'have you heard' questions, as long as it has a good-faith basis. The defense opened the door.",
    cite: 'FRE 404(a)(2)(A), 405(a)',
    traps: {
      character: "Normally the bar applies, but the defense opened the door by calling a witness to testify to Hale's peacefulness.",
      prejudice: "It is damaging, but unfair prejudice means an improper emotional pull, and the defense invited this inquiry."
    }
  },
  {
    id: 'h07', diff: 2,
    setting: "State v. Nolan, a vehicular manslaughter trial over a drunk-driving crash. The prosecutor wants to show the jury how loved the victim was.",
    lines: [
      ['C', 'The State offers Exhibit 12, a ten-minute slideshow from the victim\'s funeral, showing her family in tears.']
    ],
    answer: 'prejudice', alt: 'relevance',
    why: "The slideshow proves nothing about whether Nolan was impaired or caused the crash. Its main effect is to stir sympathy, so the risk of unfair prejudice substantially outweighs any value. A relevance objection would also be sustained.",
    cite: 'FRE 403, 401'
  },
  {
    id: 'h08', diff: 2,
    setting: 'State v. Price, a threatening-calls trial. A voicemail has just been played. The prosecutor is questioning a friend of the defendant.',
    lines: [
      ['Q', 'Do you recognize the voice on the recording?'],
      ['A', "Yes. I've known Danny Price for twenty years, and that's his voice."]
    ],
    answer: 'none',
    why: "A witness who has heard the person speak enough to be familiar with the voice can identify it. Twenty years of friendship is plenty of familiarity.",
    cite: 'FRE 901(b)(5), 701',
    traps: {
      foundation: "The prosecutor laid the foundation: twenty years of familiarity is enough for a lay witness to identify a voice.",
      opinion: "Identifying a familiar voice is a standard lay opinion based on the witness's own perception."
    }
  },
  {
    id: 'h09', diff: 2,
    setting: "Dalton Hardware v. Mercer Supply, a collection suit. Ms. Alvarez is the plaintiff's accounts clerk. She has just testified that Exhibit 6, a monthly sales report, was made at or near the time of each sale by someone with knowledge, is kept in the regular course of business, and is made as a regular practice.",
    lines: [
      ['C', 'Plaintiff offers Exhibit 6 into evidence.']
    ],
    answer: 'none',
    why: "The witness has covered every element of the business-records exception: made at or near the time, by someone with knowledge, kept in the regular course, and made as a regular practice.",
    cite: 'FRE 803(6)',
    traps: {
      hearsay: "A report is hearsay in form, but the clerk has laid every element of the business-records exception.",
      foundation: "The foundation has been laid: Ms. Alvarez described how the record is made and kept."
    }
  },
  {
    id: 'h10', diff: 2,
    setting: 'State v. Mercer, a drug-distribution trial. The prosecutor is questioning a detective who has ten years in narcotics. The State has not offered him as an expert.',
    lines: [
      ['Q', 'Based on your training and experience, does the quantity and packaging suggest personal use or sale?'],
      ['A', 'Distribution.']
    ],
    answer: 'opinion',
    why: "An opinion that rests on training and specialized experience is expert testimony. The detective has not been qualified as an expert, so he cannot give it as a lay witness.",
    cite: 'FRE 701(c), 702',
    traps: {
      personal: "The detective personally saw the evidence, so the issue is not what he knows. The problem is that his opinion depends on specialized training, which makes it expert testimony."
    }
  },
  {
    id: 'h11', diff: 2,
    setting: "State v. Ortega, an assault trial. The defense lawyer is questioning the defendant's sister, who was not at the scene.",
    lines: [
      ['Q', 'What did your brother tell you right after the arrest?'],
      ['A', "He said, 'I never touched that man.'"]
    ],
    answer: 'hearsay',
    why: "A party's own statement escapes the hearsay rule only when the opposing side offers it against him. Here the defendant is offering his own out-of-court denial to prove it is true, which is classic hearsay.",
    cite: 'FRE 801(c), 801(d)(2)',
    traps: {
      none: "The rule that treats a party's statements as non-hearsay applies only when they are offered against that party. Ortega's own words, offered by Ortega, get no such pass."
    }
  },
  {
    id: 'h12', diff: 2,
    setting: 'State v. Brandt, a shooting trial. The prosecutor is questioning Mr. Soto, who saw a man running away but did not see who fired the shot.',
    lines: [
      ['Q', 'Who do you think fired the shot?'],
      ['A', "The defendant, I guess. He's the type."]
    ],
    answer: 'personal', alt: 'character',
    why: "Soto did not see the shooting, so his answer is a guess. The 'he's the type' remark also invites the jury to decide on character alone, which would be a second ground for an objection.",
    cite: 'FRE 602, 404(a)'
  },
  {
    id: 'h13', diff: 2,
    setting: 'State v. Moran, a homicide trial. The defense has stipulated to the cause of death, and the jury has already seen one autopsy photo. The prosecutor now offers eleven more showing the same wounds.',
    lines: [
      ['C', 'The State offers Exhibits 14 through 24, autopsy photographs.']
    ],
    answer: 'prejudice',
    why: "With the cause of death undisputed and one photo already in evidence, the extra gruesome photographs add almost nothing and risk inflaming the jury. The court may exclude evidence that is needlessly cumulative or unfairly prejudicial.",
    cite: 'FRE 403',
    traps: {
      relevance: "Autopsy photos are relevant in general, but here they are repetitive. The stronger ground is that their repetition and shock value substantially outweigh their usefulness."
    }
  },
  {
    id: 'h14', diff: 2,
    setting: 'State v. Dale, a fraud trial. The defense lawyer is cross-examining a bank teller who told police she was certain of her identification.',
    lines: [
      ['Q', 'So when you told police you were certain, you were lying then, or you are lying now. Which is it?']
    ],
    answer: 'argumentative', alt: 'compound',
    why: "The question forces a false choice and argues with the witness instead of seeking a fact. It also bundles two accusations, so a compound objection would work, but the question is chiefly argumentative. A proper version would ask whether she told police she was certain and whether she is as certain today.",
    cite: 'FRE 611(a)'
  },
  {
    id: 'h15', diff: 2,
    setting: 'State v. Hughes, a robbery trial. The prosecutor is questioning the store clerk on direct examination. The clerk is cooperative and has not been declared hostile.',
    lines: [
      ['Q', 'And at that point the man in the green hoodie, the defendant, reached into his jacket and pulled out a gun, correct?']
    ],
    answer: 'leading',
    why: "The question tells the clerk exactly what to say on the central disputed fact, including the identification. On direct, the lawyer must ask open questions such as 'What happened next?'",
    cite: 'FRE 611(c)'
  }
];
