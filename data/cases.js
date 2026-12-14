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

  {
    id: 'e11', diff: 0,
    setting: 'Brooks v. FreshMart, a food-safety suit. The plaintiff\'s lawyer is questioning a shopper.',
    lines: [
      ['Q', 'Did the store sell expired meat?'],
      ['A', 'Yes. My friend Dana told me she bought a rotten chicken there last month.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: "Dana is not testifying. Her statement is repeated to prove the store sold bad meat, which is hearsay. The shopper also did not see it herself, so a personal-knowledge objection would work too.",
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'e12', diff: 0,
    setting: 'State v. Cole, an assault trial. The prosecutor is questioning the alleged victim on direct examination.',
    lines: [
      ['Q', "And you felt scared for your life, didn't you?"]
    ],
    answer: 'leading',
    why: "On direct, the lawyer cannot suggest the answer. The question should be open, such as 'How did you feel?'",
    cite: 'FRE 611(c)'
  },
  {
    id: 'e13', diff: 0,
    setting: "Pruitt v. Zenith Air, a lost-luggage suit. The plaintiff's lawyer is questioning the airline's baggage manager.",
    lines: [
      ['Q', 'What is your favorite sports team?']
    ],
    answer: 'relevance',
    why: "The manager's favorite team has nothing to do with whether the airline lost the luggage.",
    cite: 'FRE 401-402'
  },
  {
    id: 'e14', diff: 0,
    setting: 'State v. Yates, a hit-and-run trial. The witness was in her basement and only heard a crash.',
    lines: [
      ['Q', 'What color was the car that drove away?'],
      ['A', "I didn't see it, but it was probably red."]
    ],
    answer: 'personal',
    why: "She admits she did not see the car. A witness may testify only to what she perceived, not to what she guesses.",
    cite: 'FRE 602'
  },
  {
    id: 'e15', diff: 0,
    setting: "Moss v. Arden Corp., a contract dispute. The defense lawyer is cross-examining the plaintiff's manager.",
    lines: [
      ['Q', 'What time did the meeting start?'],
      ['A', 'Nine o\'clock.'],
      ['Q', 'Nine o\'clock, you said?'],
      ['A', 'Yes, nine.'],
      ['Q', 'Again, what time did the meeting start?']
    ],
    answer: 'asked',
    why: "The witness has twice given the same answer. A third round only wastes time and pressures the witness.",
    cite: 'FRE 611(a)'
  },
  {
    id: 'e16', diff: 0,
    setting: 'State v. Pace, a drunk-driving trial. The prosecutor is questioning the arresting officer.',
    lines: [
      ['Q', 'Where were you patrolling, and what time did you start your shift, and who was your partner?']
    ],
    answer: 'compound',
    why: "That is three questions in one. The witness cannot answer them all at once, and the record becomes confusing.",
    cite: 'FRE 611(a)'
  },
  {
    id: 'e17', diff: 0,
    setting: "State v. Ng, a theft trial. The prosecutor is questioning Ng's neighbor. The defense has not offered any character evidence.",
    lines: [
      ['Q', 'Isn\'t Mr. Ng generally a dishonest person?']
    ],
    answer: 'character',
    why: "The prosecution cannot attack the defendant's character to suggest he stole this time, unless the defendant opens that door first.",
    cite: 'FRE 404(a)(1)'
  },
  {
    id: 'e18', diff: 0,
    setting: "Marsh v. Lakeview Clinic, a malpractice suit. The plaintiff's lawyer is questioning the patient's husband, who is not a doctor and was not in the operating room.",
    lines: [
      ['Q', "Did the surgeon's technique fall below the accepted standard of care?"],
      ['A', 'Yes. It was clearly negligent.']
    ],
    answer: 'opinion',
    why: "Judging a surgeon's technique against the standard of care takes medical expertise. A layperson cannot give that opinion.",
    cite: 'FRE 701-702'
  },
  {
    id: 'e19', diff: 0,
    setting: 'State v. Pratt, a burglary trial. No witness has testified about any security camera.',
    lines: [
      ['C', 'The State offers Exhibit 2, a video from a security camera, into evidence.']
    ],
    answer: 'foundation',
    why: "Someone must first testify where the video came from and that it accurately shows what it claims. Nobody has done so.",
    cite: 'FRE 901(a)'
  },
  {
    id: 'e20', diff: 0,
    setting: "Reyes v. Cityline Bus, an injury suit. The plaintiff's lawyer is questioning Reyes's daughter, who was not at any medical appointment.",
    lines: [
      ['Q', 'What do you know about her knee?'],
      ['A', 'My mom told me the doctor said the knee is permanently damaged.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: "The daughter is repeating her mother's account of what the doctor said, and it is offered to prove the knee is permanently damaged. That is hearsay, and the daughter has no personal knowledge of the diagnosis.",
    cite: 'FRE 801(c), 802, 805'
  },
  {
    id: 'e21', diff: 0,
    setting: "State v. Lee, a fraud trial. The prosecutor begins direct examination of the bank's first witness.",
    lines: [
      ['Q', 'Please state your name and occupation for the record.']
    ],
    answer: 'none',
    why: "Background questions at the start of a witness's testimony are proper. Stay seated.",
    cite: 'FRE 611, 401',
    traps: {
      relevance: "Basic background about who the witness is helps the jury weigh the testimony. Judges allow it."
    }
  },
  {
    id: 'e22', diff: 0,
    setting: 'State v. Ortiz, an assault trial. The prosecutor is questioning a neighbor who watched a fight from her window.',
    lines: [
      ['Q', 'What did you see?'],
      ['A', 'I saw two men shoving each other, and then the shorter one swung first.']
    ],
    answer: 'none',
    why: "The question is open, not leading, and the witness describes what she saw herself. Nothing here is objectionable.",
    cite: 'FRE 602, 611(c)',
    traps: {
      personal: "She watched it from her window, so she has personal knowledge.",
      leading: "The question is open-ended. It does not suggest an answer."
    }
  },
  {
    id: 'e23', diff: 0,
    setting: 'State v. Kemp, a burglary trial. The prosecutor is questioning a neighbor who never spoke to Kemp.',
    lines: [
      ['Q', 'What was the defendant thinking when he walked up to the house?'],
      ['A', 'Probably that nobody was home and he could get away with it.']
    ],
    answer: 'personal',
    why: "A witness cannot read another person's mind. She may describe what she saw Kemp do, not guess what he was thinking.",
    cite: 'FRE 602'
  },
  {
    id: 'e24', diff: 0,
    setting: "State v. Wynn, an assault trial. The prosecutor is cross-examining the defendant's friend.",
    lines: [
      ['Q', 'Oh, please. Who are you kidding with this story?']
    ],
    answer: 'argumentative',
    why: "This is a sneer, not a question. It argues with the witness and asks for no fact.",
    cite: 'FRE 611(a)'
  },
  {
    id: 'e25', diff: 0,
    setting: 'State v. Haas, a robbery trial. The prosecutor is questioning an eyewitness on direct examination.',
    lines: [
      ['Q', 'The man wore a red scarf, correct?']
    ],
    answer: 'leading',
    why: "The lawyer is supplying the detail. On direct the question should be open: 'What was he wearing?'",
    cite: 'FRE 611(c)'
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

  {
    id: 'm13', diff: 1,
    setting: "Nolan v. Orbit Software, a data-breach suit. Orbit is the defendant. The plaintiff's lawyer is questioning Nolan about a conversation with Orbit's sales manager, who was an Orbit employee speaking about his job.",
    lines: [
      ['Q', "What did Orbit's sales manager tell you about the software's security?"],
      ['A', "He said, 'Our system has never been breached.'"]
    ],
    answer: 'none',
    why: "A statement by the opposing party's employee, made during the employment on a matter within the scope of the job, is not hearsay when offered against that party.",
    cite: 'FRE 801(d)(2)(D)',
    traps: {
      hearsay: "It is an out-of-court statement, but the rules treat an opposing party's employee's job-related statements as non-hearsay when offered against that party."
    }
  },
  {
    id: 'm14', diff: 1,
    setting: 'State v. Garza, a drunk-driving trial. The prosecutor is questioning the bartender who served Garza.',
    lines: [
      ['Q', 'Did the defendant appear intoxicated to you?'],
      ['A', 'Yes. He was slurring, swaying, and I could smell alcohol on him.']
    ],
    answer: 'none',
    why: "Ordinary witnesses may give opinions about intoxication based on what they saw, heard, and smelled. No expertise is needed.",
    cite: 'FRE 701',
    traps: {
      opinion: "Seeing whether someone is drunk is a classic permitted lay opinion, grounded in the witness's own perceptions."
    }
  },
  {
    id: 'm15', diff: 1,
    setting: "Pruitt v. Cole, a dog-bite suit. The plaintiff's lawyer is questioning the plaintiff about a text from a neighbor who is not testifying.",
    lines: [
      ['Q', "What did the neighbor's text say?"],
      ['A', "She wrote that Cole's dog had bitten two other kids last summer."]
    ],
    answer: 'hearsay', alt: 'personal',
    why: "The text is an out-of-court statement offered to prove the dog had bitten before. The neighbor should testify, and the plaintiff has no personal knowledge of those earlier bites.",
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'm16', diff: 1,
    setting: 'State v. Mills, a drug-possession trial. The prosecutor is questioning Officer Banks, who collected the substance but ran no tests. The lab analyst is not testifying.',
    lines: [
      ['Q', 'What did the lab report conclude about the substance?'],
      ['A', 'The report says it was cocaine.']
    ],
    answer: 'hearsay', alt: 'foundation',
    why: "The report is an out-of-court statement by an analyst who is not in court, offered to prove the substance was cocaine. The officer cannot vouch for the testing, so the State needs the analyst or a recognized exception.",
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'm17', diff: 1,
    setting: 'State v. Tate, a stabbing trial. After cross-examination, the prosecutor conducts redirect of the eyewitness.',
    lines: [
      ['Q', 'So he was definitely holding the knife in his right hand, correct?']
    ],
    answer: 'leading',
    why: "Redirect is part of the calling party's examination, so the leading rule still applies. The lawyer should ask 'Which hand held the knife?'",
    cite: 'FRE 611(c)'
  },
  {
    id: 'm18', diff: 1,
    setting: "State v. Brooks, a burglary trial. The prosecutor is cross-examining Brooks's alibi witness.",
    lines: [
      ['Q', "Isn't it true you left work at five, stopped for gas, and then went straight to Brooks's house?"]
    ],
    answer: 'compound',
    why: "Leading is fine on cross, but this stacks three assertions into one question. The witness cannot answer yes or no cleanly.",
    cite: 'FRE 611(a)',
    traps: {
      leading: "Leading questions are allowed on cross. The real problem is that three assertions are packed into one."
    }
  },
  {
    id: 'm19', diff: 1,
    setting: 'State v. Greer, an assault trial over a parking-lot fight. The defense is cross-examining the victim, who owns a software company.',
    lines: [
      ['Q', 'About how much money does your company make each year?']
    ],
    answer: 'relevance',
    why: "The victim's company revenue does not make any fact about the fight more or less likely.",
    cite: 'FRE 401-402'
  },
  {
    id: 'm20', diff: 1,
    setting: 'Quinn v. Harlan, a car accident case. The witness was inside a store and only heard the crash. She never saw the cars.',
    lines: [
      ['Q', 'How fast was the blue sedan going when it entered the intersection?'],
      ['A', 'Very fast. Probably seventy.']
    ],
    answer: 'personal',
    why: "She did not see the car, so her speed estimate is a guess. A witness may estimate speed only from what she watched.",
    cite: 'FRE 602, 701',
    traps: {
      opinion: "Estimating speed is a permitted lay opinion when the witness watched the car. She did not, so the problem is that she has nothing to base it on."
    }
  },
  {
    id: 'm21', diff: 1,
    setting: "Ortiz v. Strider Motors, a defective-brakes suit. The plaintiff's lawyer is questioning a customer who is not an engineer or mechanic.",
    lines: [
      ['Q', 'Was the brake failure caused by a design defect?'],
      ['A', 'Yes. The design was clearly defective.']
    ],
    answer: 'opinion',
    why: "Whether a brake system was defectively designed takes technical expertise. A customer can describe what happened when she braked, not diagnose the engineering.",
    cite: 'FRE 701(c), 702'
  },
  {
    id: 'm22', diff: 1,
    setting: 'Walsh v. Gray, a car accident case over who was speeding. The plaintiff\'s lawyer is cross-examining Gray.',
    lines: [
      ['Q', "You've gotten three speeding tickets before, haven't you?"]
    ],
    answer: 'character', alt: 'relevance',
    why: "Past tickets are offered to show Gray is a habitual speeder and so probably sped this time. That is propensity reasoning, which the rules forbid.",
    cite: 'FRE 404(b)(1), 401'
  },
  {
    id: 'm23', diff: 1,
    setting: 'Rowan v. City of Milton, a pothole injury case. The plaintiff\'s lawyer is questioning a witness who took a photo of the road.',
    lines: [
      ['Q', 'Is Exhibit 3 a fair and accurate picture of Elm Street as it looked that afternoon?'],
      ['A', 'Yes. I took it myself about an hour after the fall.'],
      ['C', 'Plaintiff offers Exhibit 3.']
    ],
    answer: 'none',
    why: "The photographer identified the photo and said it accurately shows the scene. That is all the foundation a photograph needs.",
    cite: 'FRE 901(b)(1)',
    traps: {
      foundation: "The foundation is there: the person who took the photo said it fairly and accurately shows the scene."
    }
  },
  {
    id: 'm24', diff: 1,
    setting: "State v. Lyle, a robbery trial. The defense is cross-examining the prosecution's eyewitness, who testified the getaway car was black.",
    lines: [
      ['Q', 'Didn\'t you tell Officer Ray at the scene that the car was blue?'],
      ['A', 'I might have.']
    ],
    answer: 'none',
    why: "A prior inconsistent statement may be used on cross to test the witness's credibility. It is offered to show she changed her story, not to prove the car was blue.",
    cite: 'FRE 611(b), 613',
    traps: {
      hearsay: "Used to impeach, a prior statement is not offered for its truth. It shows the witness said something different before."
    }
  },
  {
    id: 'm25', diff: 1,
    setting: "Doyle v. SkyTrek Airways, a negligence suit. The defense is cross-examining the plaintiff's ground-crew witness.",
    lines: [
      ['Q', 'Let me get this straight. You stood ten feet away and somehow saw nothing at all?']
    ],
    answer: 'argumentative',
    why: "The lawyer is voicing disbelief to score a point with the jury. Cross may challenge a witness, but the question must seek a fact.",
    cite: 'FRE 611(a)',
    traps: {
      leading: "Leading questions are allowed on cross. The problem is the sarcastic, argumentative tone."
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
  },
  {
    id: 'h16', diff: 2,
    setting: "State v. Rowe, a murder trial. Rowe claims self-defense. The defense is questioning a longtime acquaintance of the victim, Mr. Kane.",
    lines: [
      ['Q', 'In your opinion, was Mr. Kane a violent person?'],
      ['A', 'Yes. He had a fierce temper and was always picking fights.']
    ],
    answer: 'none',
    why: "A defendant may offer evidence of a pertinent trait of the victim, and opinion or reputation testimony is the permitted form. A violent streak bears directly on a self-defense claim. This opens the door for the prosecution to respond.",
    cite: 'FRE 404(a)(2)(B), 405(a)',
    traps: {
      character: "Character evidence is usually barred, but a defendant may offer a pertinent trait of the victim, such as violence in a self-defense case.",
      personal: "Opinion testimony about a person's character is allowed when the witness knows the person well."
    }
  },
  {
    id: 'h17', diff: 2,
    setting: 'State v. Lund, a homicide trial. Ms. Hart died of her stab wounds an hour later. The prosecutor is questioning the paramedic who treated her at the scene. Hart believed she was dying.',
    lines: [
      ['Q', 'What did Ms. Hart say before she lost consciousness?'],
      ['A', "She whispered, 'Tom stabbed me. I'm not going to make it.'"]
    ],
    answer: 'none',
    why: "In a homicide prosecution, a statement made by the victim while believing death was imminent, about the cause or circumstances of the death, is an exception to the hearsay rule. Hart has since died, so she is unavailable.",
    cite: 'FRE 804(b)(2)',
    traps: {
      hearsay: "It is hearsay in form, but a dying declaration made in a homicide case is a recognized exception."
    }
  },
  {
    id: 'h18', diff: 2,
    setting: "Park v. Meridian Transit, a bus crash case. The bystander who shouted at the scene did not testify at trial. Park's lawyer is questioning an investigator who tracked him down three days later.",
    lines: [
      ['Q', 'What did the man on the corner tell you when you found him on Friday?'],
      ['A', "He said, 'The bus ran the light.'"]
    ],
    answer: 'hearsay',
    why: "The statement was made calmly three days after the crash and is offered to prove the bus ran the light. The excited-utterance and present-sense exceptions need the statement to come during or right after the event.",
    cite: 'FRE 801(c), 802',
    traps: {
      none: "A statement shouted at the moment of the crash can qualify as an excited utterance. One made calmly days later cannot."
    }
  },
  {
    id: 'h19', diff: 2,
    setting: "State v. Roe, a drug-conspiracy trial. The judge has found it more likely than not that Roe and Shaw were in a conspiracy. The prosecutor is questioning an informant about something Shaw said at the warehouse while the deal was being planned.",
    lines: [
      ['Q', 'What did Mr. Shaw tell you at the warehouse?'],
      ['A', "He said, 'Roe and I will split the cash after the delivery.'"]
    ],
    answer: 'none',
    why: "A statement by a co-conspirator, made during and in furtherance of the conspiracy, is not hearsay when offered against another member. The judge has already made the required finding.",
    cite: 'FRE 801(d)(2)(E)',
    traps: {
      hearsay: "Shaw is not on the stand, but a co-conspirator's statement made during and to further the conspiracy is defined as non-hearsay when offered against another conspirator."
    }
  },
  {
    id: 'h20', diff: 2,
    setting: 'State v. Cortez, a threats trial. A detective testified that he received an audio file from an anonymous source. Nobody has identified who is speaking or whether the file is complete and unaltered.',
    lines: [
      ['C', 'The State offers Exhibit 10, an audio recording, and asks to play it for the jury.']
    ],
    answer: 'foundation',
    why: "Before a recording is played, someone must show it is what the State claims: who is speaking and that it accurately reflects the conversation. An anonymous source and unidentified voices leave that unproven.",
    cite: 'FRE 901(a), 901(b)(5)',
    traps: {
      hearsay: "Hearsay may matter once the recording is authenticated. The first problem is that no one has shown who is speaking or that the file is genuine."
    }
  },
  {
    id: 'h21', diff: 2,
    setting: "State v. Dix, a robbery trial. The prosecutor is questioning the eyewitness, Ms. Reed, on direct. The defense has not yet challenged her credibility.",
    lines: [
      ['Q', 'Right after the robbery, did you tell your sister who did it?'],
      ['A', 'Yes. I told her it was Dix.']
    ],
    answer: 'hearsay',
    why: "Reed's own earlier statement, repeated to prove it was Dix, is hearsay. An earlier consistent statement is non-hearsay only after the other side attacks her credibility in a particular way, and that has not happened yet.",
    cite: 'FRE 801(c), 801(d)(1)(B)',
    traps: {
      none: "A witness's earlier statement is not automatically admissible. The rule for prior consistent statements applies only after the opposing side attacks the witness, for example by suggesting she recently made up her story."
    }
  },
  {
    id: 'h22', diff: 2,
    setting: 'State v. Marsh, an assault trial. The witness watched the fight from a hundred feet away and could not hear what was said.',
    lines: [
      ['Q', 'What did the defendant intend when he swung the bat?'],
      ['A', 'To kill him.']
    ],
    answer: 'personal',
    why: "From a hundred feet away, the witness can describe what she saw. Declaring what the defendant secretly intended is a guess about his mind.",
    cite: 'FRE 602',
    traps: {
      opinion: "Lay witnesses may give opinions grounded in what they perceived. Here the witness could not perceive intent, so she is speculating."
    }
  },
  {
    id: 'h23', diff: 2,
    setting: "Park v. Larch Apartments, a suit over a fall on a broken railing. The plaintiff must prove the landlord knew the railing was loose. The plaintiff's lawyer is questioning the landlord.",
    lines: [
      ['Q', 'Did you receive complaints about the railing?'],
      ['A', 'Yes. Three tenants told me the railing was loose.']
    ],
    answer: 'none',
    why: "The tenants' statements are not offered to prove the railing was loose. They are offered to show the landlord was told, which goes to notice. A statement offered for its effect on the listener is not hearsay.",
    cite: 'FRE 801(c)(2)',
    traps: {
      hearsay: "The statements would be hearsay if offered to prove the railing was actually loose. Here they show what the landlord knew, which is what the claim turns on."
    }
  },
  {
    id: 'h24', diff: 2,
    setting: "State v. Roe, a drug-conspiracy trial. After his arrest, Shaw told police the following. The conspiracy had ended, and Shaw is not testifying. The prosecutor is questioning the detective who took Shaw's statement.",
    lines: [
      ['Q', 'What did Mr. Shaw tell you at the station?'],
      ['A', "He said, 'Roe planned all of it. I only drove the car.'"]
    ],
    answer: 'hearsay',
    why: "A co-conspirator's statement counts as non-hearsay only if made during and in furtherance of the conspiracy. An after-arrest statement shifting blame to Roe does neither.",
    cite: 'FRE 801(c), 801(d)(2)(E), 802',
    traps: {
      none: "Co-conspirator statements are admissible only when made during and to advance the conspiracy. After arrest, Shaw was trying to protect himself, not further the plan."
    }
  },
  {
    id: 'h25', diff: 2,
    setting: 'State v. Boone, a fraud trial. The prosecutor is cross-examining Boone, the defendant, who testified in his own defense.',
    lines: [
      ['Q', "You've been divorced twice, haven't you?"]
    ],
    answer: 'relevance', alt: 'prejudice',
    why: "Boone's marital history has nothing to do with the fraud charge or his truthfulness. Its only effect is to paint him in a bad light, so an unfair-prejudice objection would also work.",
    cite: 'FRE 401-402, 403'
  }
];
