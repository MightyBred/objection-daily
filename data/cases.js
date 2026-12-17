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
    answer: 'character', alt: 'leading',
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
    setting: 'Walsh Logistics v. Tran, a contract dispute over late deliveries. The defense lawyer is cross-examining the plaintiff\'s CEO.',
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
      ['Q', 'What did your brother tell you the day after his arrest?'],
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
      ['Q', 'A week after the robbery, what did you tell your sister the man was carrying?'],
      ['A', 'I told her he had a silver pistol.']
    ],
    answer: 'hearsay',
    why: "Reed's own earlier statement, repeated to prove there was a pistol, is hearsay. An earlier consistent statement is non-hearsay only after the other side attacks her credibility in a particular way, and that has not happened yet.",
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
  },

  /* ------------------------- MORE EASY ------------------------- */
  {
    id: 'e26', diff: 0,
    setting: 'State v. Alvarez, a theft trial. The prosecutor is questioning a shop owner.',
    lines: [
      ['Q', 'How do you know who took the radio?'],
      ['A', 'My delivery driver told me the next day that he saw Mr. Alvarez walk out with it.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'The driver is not on the stand, and his words are repeated to prove Alvarez took the radio. The owner did not see it himself.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'e27', diff: 0,
    setting: 'Kim v. Metro Gym, an injury case. Kim\'s lawyer is questioning a gym member.',
    lines: [
      ['Q', 'Was the treadmill broken before the accident?'],
      ['A', 'Yes. Another member told me it had been jerking for weeks.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'The other member\'s statement is offered to prove the treadmill really was jerking. That member needs to testify.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'e28', diff: 0,
    setting: 'State v. Bishop, an arson trial. The prosecutor is questioning a mail carrier.',
    lines: [
      ['Q', 'What do you know about who started the fire?'],
      ['A', 'A woman at the diner said it was definitely Bishop.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'A stranger\'s accusation, repeated to prove Bishop started the fire, is textbook hearsay.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'e29', diff: 0,
    setting: 'Ford v. Sunrise Movers, a damaged-property suit. Ford\'s lawyer is questioning Ford\'s roommate, who was at work during the move.',
    lines: [
      ['Q', 'What happened to the piano?'],
      ['A', 'Ford told me a week later that the movers dropped it down the stairs.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'The roommate is passing along Ford\'s account to prove the movers dropped the piano. He saw nothing himself.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'e30', diff: 0,
    setting: 'State v. Nwosu, a trespassing trial. The prosecutor is questioning a park ranger.',
    lines: [
      ['Q', 'How did you learn the gate had been climbed?'],
      ['A', 'A camper mailed me a note the following week saying he watched the defendant climb it.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'A written note is still an out-of-court statement. It is offered to prove the defendant climbed the gate, and the camper is not testifying.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'e31', diff: 0,
    setting: 'Lopez v. Grand Hotel, a theft-from-room claim. Lopez\'s lawyer is questioning a hotel guest from down the hall.',
    lines: [
      ['Q', 'Who went into Ms. Lopez\'s room?'],
      ['A', 'The man in the next room emailed me that it was a housekeeper.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'The email is a statement made outside court and offered for its truth. The guest has no first-hand knowledge.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'e32', diff: 0,
    setting: 'State v. Frost, a shoplifting trial. The prosecutor is questioning a store manager who was off duty that day.',
    lines: [
      ['Q', 'What happened in aisle four?'],
      ['A', 'My cashier told me the next day that Ms. Frost slipped perfume into her coat.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'The cashier saw it, not the manager. Repeating the cashier\'s statement to prove the theft is hearsay.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'e33', diff: 0,
    setting: 'Ibarra v. Keene, a fence-damage suit. Ibarra\'s lawyer is questioning Ibarra\'s cousin, who lives out of town.',
    lines: [
      ['Q', 'Who knocked down the fence?'],
      ['A', 'A neighbor posted online that Keene backed his truck into it.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'An online post is an out-of-court statement. Here it is offered to prove exactly what it says.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'e34', diff: 0,
    setting: 'State v. Carter, a car-theft trial. The prosecutor is questioning the car\'s owner.',
    lines: [
      ['Q', 'What kind of music do you listen to at home?']
    ],
    answer: 'relevance',
    why: 'The owner\'s taste in music has nothing to do with who took the car.',
    cite: 'FRE 401-402'
  },
  {
    id: 'e35', diff: 0,
    setting: 'Sato v. BrightWash Laundry, a ruined-clothing claim. Sato\'s lawyer is questioning the laundry\'s manager.',
    lines: [
      ['Q', 'Where did you go on vacation last summer?']
    ],
    answer: 'relevance',
    why: 'The manager\'s vacation does not make it any more or less likely that the clothes were ruined.',
    cite: 'FRE 401-402'
  },
  {
    id: 'e36', diff: 0,
    setting: 'State v. Holt, an assault trial. The defense lawyer is cross-examining the alleged victim.',
    lines: [
      ['Q', 'Do you prefer cats or dogs?']
    ],
    answer: 'relevance',
    why: 'A pet preference tells the jury nothing about the alleged assault or the witness\'s truthfulness.',
    cite: 'FRE 401-402'
  },
  {
    id: 'e37', diff: 0,
    setting: 'Munoz v. PeakFit, a billing dispute. The defense lawyer is cross-examining Munoz.',
    lines: [
      ['Q', 'What did you eat for breakfast this morning?']
    ],
    answer: 'relevance',
    why: 'Today\'s breakfast has no bearing on a disputed gym bill.',
    cite: 'FRE 401-402'
  },
  {
    id: 'e38', diff: 0,
    setting: 'State v. Reyes, a forgery trial. The prosecutor is questioning a handwriting witness.',
    lines: [
      ['Q', 'How tall is your husband?']
    ],
    answer: 'relevance',
    why: 'The height of the witness\'s husband cannot help decide whether a signature was forged.',
    cite: 'FRE 401-402'
  },
  {
    id: 'e39', diff: 0,
    setting: 'Bauer v. Crest Roofing, a leaky-roof suit. Bauer\'s lawyer is questioning the roofing crew leader.',
    lines: [
      ['Q', 'Which candidate did you vote for in the last election?']
    ],
    answer: 'relevance',
    why: 'The crew leader\'s vote says nothing about whether the roof was installed properly.',
    cite: 'FRE 401-402'
  },
  {
    id: 'e40', diff: 0,
    setting: 'State v. Osei, a speeding trial. The prosecutor is questioning the officer who ran the radar.',
    lines: [
      ['Q', 'What is your shoe size?']
    ],
    answer: 'relevance',
    why: 'Shoe size has no connection to the accuracy of a speed reading.',
    cite: 'FRE 401-402'
  },
  {
    id: 'e41', diff: 0,
    setting: 'State v. Quinn, a burglary trial. The prosecutor is questioning a homeowner on direct examination.',
    lines: [
      ['Q', 'You locked your front door before bed, didn\'t you?']
    ],
    answer: 'leading',
    why: 'The question hands the witness the answer. Ask instead: \'What did you do before bed?\'',
    cite: 'FRE 611(c)'
  },
  {
    id: 'e42', diff: 0,
    setting: 'Park v. Ellis, a collision case. Park\'s own lawyer is questioning her on direct examination.',
    lines: [
      ['Q', 'The light was green when you entered the intersection, right?']
    ],
    answer: 'leading',
    why: 'On the key disputed fact, the lawyer is testifying for the witness. The question should be: \'What color was the light?\'',
    cite: 'FRE 611(c)'
  },
  {
    id: 'e43', diff: 0,
    setting: 'State v. Dawson, an assault trial. The defense lawyer is questioning the defendant on direct examination.',
    lines: [
      ['Q', 'You only pushed him because he grabbed you first, correct?']
    ],
    answer: 'leading',
    why: 'This supplies the whole self-defense story. Direct examination must let the witness tell it.',
    cite: 'FRE 611(c)'
  },
  {
    id: 'e44', diff: 0,
    setting: 'Hughes v. Valley Vet, a pet-care malpractice suit. Hughes\'s lawyer is questioning her on direct examination.',
    lines: [
      ['Q', 'Your dog was perfectly healthy before that visit, wasn\'t he?']
    ],
    answer: 'leading',
    why: 'The tag question tells the witness to say yes. Ask how the dog was before the visit.',
    cite: 'FRE 611(c)'
  },
  {
    id: 'e45', diff: 0,
    setting: 'State v. Lim, a fraud trial. The prosecutor is questioning a customer on direct examination. The customer is cooperative.',
    lines: [
      ['Q', 'And you never agreed to that second charge, did you?']
    ],
    answer: 'leading',
    why: 'The question suggests its own answer on a central fact. Ask what, if anything, the customer agreed to.',
    cite: 'FRE 611(c)'
  },
  {
    id: 'e46', diff: 0,
    setting: 'Novak v. Harbor Catering, a contract suit. Novak\'s lawyer is questioning Novak on direct examination.',
    lines: [
      ['Q', 'The food arrived two hours late and it was cold, correct?']
    ],
    answer: 'leading', alt: 'compound',
    why: 'The lawyer is describing the delivery for the witness. The question should ask when and how the food arrived.',
    cite: 'FRE 611(c)'
  },
  {
    id: 'e47', diff: 0,
    setting: 'State v. Grimes, a vandalism trial. The prosecutor is questioning a janitor on direct examination.',
    lines: [
      ['Q', 'It was the defendant holding the paint can, wasn\'t it?']
    ],
    answer: 'leading',
    why: 'The identification comes from the lawyer instead of the witness. Ask: \'Who was holding the can?\'',
    cite: 'FRE 611(c)'
  },
  {
    id: 'e48', diff: 0,
    setting: 'State v. Tovar, a theft trial. The prosecutor is questioning a coworker who was not in the office that day.',
    lines: [
      ['Q', 'Where did the missing laptop go?'],
      ['A', 'I bet Tovar sold it online. That\'s just my guess.']
    ],
    answer: 'personal',
    why: 'The witness says outright that it is a guess. Witnesses testify to what they perceived.',
    cite: 'FRE 602'
  },
  {
    id: 'e49', diff: 0,
    setting: 'Webb v. City Parks, a fallen-branch case. Webb\'s lawyer is questioning a jogger who arrived after the accident.',
    lines: [
      ['Q', 'How did the branch hit Ms. Webb?'],
      ['A', 'I\'d imagine it snapped and came straight down on her.']
    ],
    answer: 'personal',
    why: 'The jogger arrived afterward and is imagining what happened.',
    cite: 'FRE 602'
  },
  {
    id: 'e50', diff: 0,
    setting: 'State v. Arroyo, a break-in trial. The prosecutor is questioning a neighbor who was asleep all night.',
    lines: [
      ['Q', 'When did the window break?'],
      ['A', 'It must have been around two, I suppose. I was sleeping.']
    ],
    answer: 'personal',
    why: 'A sleeping witness did not perceive the break and is only supposing.',
    cite: 'FRE 602'
  },
  {
    id: 'e51', diff: 0,
    setting: 'Choi v. Dwyer, a noise dispute. Choi\'s lawyer is questioning a tenant who moved in after the events.',
    lines: [
      ['Q', 'How loud were Mr. Dwyer\'s parties last year?'],
      ['A', 'Probably very loud. He seems like he\'d throw big ones.']
    ],
    answer: 'personal',
    why: 'The tenant was not there last year, so this is pure speculation.',
    cite: 'FRE 602'
  },
  {
    id: 'e52', diff: 0,
    setting: 'State v. Meyer, a hit-and-run trial. The prosecutor is questioning a passerby who saw only the damaged mailbox.',
    lines: [
      ['Q', 'Who was driving the car that hit the mailbox?'],
      ['A', 'Most likely Meyer, if I had to guess.']
    ],
    answer: 'personal',
    why: 'The passerby saw the damage, not the driver.',
    cite: 'FRE 602'
  },
  {
    id: 'e53', diff: 0,
    setting: 'Silva v. Oak Bank, a dispute over a lost deposit. Silva\'s lawyer is questioning a customer who was in line that day.',
    lines: [
      ['Q', 'What was the teller thinking when she took the envelope?'],
      ['A', 'She was thinking about going home, not about counting.']
    ],
    answer: 'personal',
    why: 'No witness can read another person\'s thoughts.',
    cite: 'FRE 602'
  },
  {
    id: 'e54', diff: 0,
    setting: 'State v. Barnes, a shoplifting trial. The prosecutor is questioning a clerk who was in the stockroom.',
    lines: [
      ['Q', 'What did Barnes do at the counter?'],
      ['A', 'I couldn\'t see from back there, but I figure he pocketed something.']
    ],
    answer: 'personal',
    why: 'The clerk admits she could not see the counter.',
    cite: 'FRE 602'
  },
  {
    id: 'e55', diff: 0,
    setting: 'State v. Iqbal, a fire trial. The prosecutor is questioning a neighbor who works as a florist.',
    lines: [
      ['Q', 'From looking at the burn marks, was an accelerant used?']
    ],
    answer: 'opinion',
    why: 'Reading burn patterns takes fire-investigation expertise that a florist has not shown.',
    cite: 'FRE 701-702'
  },
  {
    id: 'e56', diff: 0,
    setting: 'Tran v. Ridge Builders, a cracked-wall suit. Tran\'s lawyer is questioning a neighbor who is a music teacher.',
    lines: [
      ['Q', 'Was the foundation engineered correctly?'],
      ['A', 'No, the load calculations were plainly wrong.']
    ],
    answer: 'opinion',
    why: 'Judging load calculations requires engineering expertise.',
    cite: 'FRE 701-702'
  },
  {
    id: 'e57', diff: 0,
    setting: 'State v. Keller, an assault trial. The prosecutor is questioning a bystander who is a cashier.',
    lines: [
      ['Q', 'Was the victim\'s arm fractured in a spiral pattern?'],
      ['A', 'Yes, I could tell it was a spiral fracture.']
    ],
    answer: 'opinion',
    why: 'Identifying a type of fracture is a medical diagnosis.',
    cite: 'FRE 701-702'
  },
  {
    id: 'e58', diff: 0,
    setting: 'Diaz v. FreshWell Foods, a food-poisoning case. Diaz\'s lawyer is questioning Diaz\'s brother, a bus driver.',
    lines: [
      ['Q', 'Which bacterium made her sick?'],
      ['A', 'It was salmonella, without a doubt.']
    ],
    answer: 'opinion',
    why: 'Naming the organism behind an illness takes medical or lab expertise.',
    cite: 'FRE 701-702'
  },
  {
    id: 'e59', diff: 0,
    setting: 'State v. Pope, a counterfeiting trial. The prosecutor is questioning a waiter.',
    lines: [
      ['Q', 'Which printing process was used to make this bill?'],
      ['A', 'It was run on an offset press with magnetic ink.']
    ],
    answer: 'opinion',
    why: 'Identifying a printing process is specialized knowledge the waiter has not shown.',
    cite: 'FRE 701-702'
  },
  {
    id: 'e60', diff: 0,
    setting: 'Ramos v. SwiftLift, an elevator injury suit. Ramos\'s lawyer is questioning a tenant who is a chef.',
    lines: [
      ['Q', 'Did a faulty governor switch cause the elevator to drop?'],
      ['A', 'Yes, the governor switch failed.']
    ],
    answer: 'opinion',
    why: 'Diagnosing an elevator\'s mechanical failure calls for an expert.',
    cite: 'FRE 701-702'
  },
  {
    id: 'e61', diff: 0,
    setting: 'State v. Ellison, a theft trial. The prosecutor is questioning a former classmate. The defense has offered no character evidence.',
    lines: [
      ['Q', 'What kind of person was Mr. Ellison in school?'],
      ['A', 'He was always a sneak and a thief.']
    ],
    answer: 'character',
    why: 'The State is using the defendant\'s character to suggest he stole this time.',
    cite: 'FRE 404'
  },
  {
    id: 'e62', diff: 0,
    setting: 'State v. Vance, an assault trial. The prosecutor is questioning Vance\'s old landlord. The defense has offered no character evidence.',
    lines: [
      ['Q', 'Would you describe Mr. Vance as a hothead?']
    ],
    answer: 'character', alt: 'leading',
    why: 'The prosecution cannot open the subject of the defendant\'s temper to show he acted on it.',
    cite: 'FRE 404'
  },
  {
    id: 'e63', diff: 0,
    setting: 'Grant v. Mills, a car accident case. Grant\'s lawyer is questioning a coworker of Mills.',
    lines: [
      ['Q', 'Is Mr. Mills generally a careless person?']
    ],
    answer: 'character',
    why: 'In a civil case, a person\'s general carelessness cannot be used to show he was careless on this occasion.',
    cite: 'FRE 404'
  },
  {
    id: 'e64', diff: 0,
    setting: 'State v. Soto, a vandalism trial. The prosecutor is questioning a neighbor. The defense has offered no character evidence.',
    lines: [
      ['Q', 'Did Mr. Soto ever damage your property in years past?'],
      ['A', 'Oh yes, he broke my fence once. He is just that kind of person.']
    ],
    answer: 'character',
    why: 'Other bad acts cannot show that the defendant is a vandal by nature.',
    cite: 'FRE 404'
  },
  {
    id: 'e65', diff: 0,
    setting: 'Lane v. Porter, a suit over a bar scuffle. Lane\'s lawyer is questioning a witness who knows Porter.',
    lines: [
      ['Q', 'Do people say Mr. Porter is the type who starts fights?']
    ],
    answer: 'character',
    why: 'In a civil assault case, reputation cannot be used to show Porter started this fight.',
    cite: 'FRE 404'
  },
  {
    id: 'e66', diff: 0,
    setting: 'State v. Cruz, a fraud trial. The prosecutor is questioning a former business contact. The defense has offered no character evidence.',
    lines: [
      ['Q', 'Tell the jury whether Ms. Cruz has always been a cheat.']
    ],
    answer: 'character',
    why: 'This invites the jury to convict on character, which the State may not raise first.',
    cite: 'FRE 404'
  },
  {
    id: 'e67', diff: 0,
    setting: 'State v. Day, a theft trial. No witness has said anything about where the watch came from.',
    lines: [
      ['C', 'The State offers Exhibit 3, a wristwatch, into evidence.']
    ],
    answer: 'foundation',
    why: 'No one has identified the watch or connected it to the case.',
    cite: 'FRE 901'
  },
  {
    id: 'e68', diff: 0,
    setting: 'Shah v. Orbit Rentals, a car rental dispute. No witness has testified about any contract.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 1, a signed rental agreement, into evidence.']
    ],
    answer: 'foundation',
    why: 'Someone must first identify the agreement and the signatures on it.',
    cite: 'FRE 901'
  },
  {
    id: 'e69', diff: 0,
    setting: 'State v. Long, a trespass trial. No one has said who took the photograph or what it shows.',
    lines: [
      ['C', 'The State offers Exhibit 5, a photograph of a backyard.']
    ],
    answer: 'foundation',
    why: 'A photograph needs a witness who can say it fairly and accurately shows the scene.',
    cite: 'FRE 901'
  },
  {
    id: 'e70', diff: 0,
    setting: 'Weiss v. Palmer, a loan dispute. The witness says she has never seen Palmer\'s handwriting.',
    lines: [
      ['Q', 'Is this note in Mr. Palmer\'s handwriting?'],
      ['A', 'I suppose it is.']
    ],
    answer: 'foundation', alt: 'personal',
    why: 'A witness must be familiar with someone\'s handwriting before identifying it.',
    cite: 'FRE 901'
  },
  {
    id: 'e71', diff: 0,
    setting: 'State v. Boyle, a threats trial. No witness has connected the letter to anyone.',
    lines: [
      ['C', 'The State offers Exhibit 8, a typed, unsigned letter, and asks to read it aloud.']
    ],
    answer: 'foundation',
    why: 'Nothing yet shows who wrote or sent the letter.',
    cite: 'FRE 901'
  },
  {
    id: 'e72', diff: 0,
    setting: 'Abbott v. Sunline Tours, a canceled-trip suit. No witness has identified the printout or said where it was found.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 6, a printout of a web page.']
    ],
    answer: 'foundation',
    why: 'A printout needs testimony showing what it is and that it accurately reflects the page.',
    cite: 'FRE 901'
  },
  {
    id: 'e73', diff: 0,
    setting: 'State v. Nash, a burglary trial. The defense lawyer is cross-examining a detective.',
    lines: [
      ['Q', 'Do you even know how to do your job?']
    ],
    answer: 'argumentative',
    why: 'This attacks the witness and seeks no fact about the case.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e74', diff: 0,
    setting: 'Ortega v. Blue Sky Pools, a construction dispute. The defense lawyer is cross-examining Ortega.',
    lines: [
      ['Q', 'You just love suing people for easy money, don\'t you?']
    ],
    answer: 'argumentative',
    why: 'The lawyer is insulting the witness and arguing to the jury.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e75', diff: 0,
    setting: 'State v. Reed, an assault trial. The prosecutor is cross-examining the defendant.',
    lines: [
      ['Q', 'How can you sit there and expect anyone to believe you?']
    ],
    answer: 'argumentative',
    why: 'This is a closing argument dressed up as a question.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e76', diff: 0,
    setting: 'Singh v. Parkview Autos, a sales dispute. Singh\'s lawyer is cross-examining the salesman.',
    lines: [
      ['Q', 'Lying to customers is just another Tuesday for you, isn\'t it?']
    ],
    answer: 'argumentative',
    why: 'The question is a jab at the witness, not a request for information.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e77', diff: 0,
    setting: 'State v. Fields, a DUI trial. The defense lawyer is cross-examining the officer.',
    lines: [
      ['Q', 'Are you incompetent, or do you just not care?']
    ],
    answer: 'argumentative',
    why: 'Both options are insults. Neither asks for a fact.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e78', diff: 0,
    setting: 'Cole v. Riverside Storage, a lost-goods suit. The defense lawyer is cross-examining Cole.',
    lines: [
      ['Q', 'That is the most ridiculous thing I have ever heard. You\'re joking, right?']
    ],
    answer: 'argumentative',
    why: 'The lawyer is commenting on the testimony instead of questioning.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e79', diff: 0,
    setting: 'State v. Kerr, a theft trial. The defense lawyer is cross-examining a clerk.',
    lines: [
      ['Q', 'Was the register open?'],
      ['A', 'Yes, it was open.'],
      ['Q', 'Was it open?'],
      ['A', 'Yes.'],
      ['Q', 'I\'ll ask again: was the register open?']
    ],
    answer: 'asked',
    why: 'The witness has given the same answer twice. A third try adds nothing.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e80', diff: 0,
    setting: 'Hale v. Juniper Spa, a burn-injury suit. The defense lawyer is cross-examining Hale.',
    lines: [
      ['Q', 'Did you sign the waiver?'],
      ['A', 'I did.'],
      ['Q', 'So did you sign it?'],
      ['A', 'I just said I did.'],
      ['Q', 'One more time, did you sign that waiver?']
    ],
    answer: 'asked',
    why: 'The question has been asked and clearly answered.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e81', diff: 0,
    setting: 'State v. Mora, a speeding trial. The defense lawyer is cross-examining the officer.',
    lines: [
      ['Q', 'How far away were you?'],
      ['A', 'About fifty yards.'],
      ['Q', 'And how far away were you?'],
      ['A', 'Fifty yards.'],
      ['Q', 'Tell me again how far away you were.']
    ],
    answer: 'asked',
    why: 'Repeating an answered question wastes time.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e82', diff: 0,
    setting: 'Dunn v. Castle Movers, a damage claim. The defense lawyer is cross-examining Dunn.',
    lines: [
      ['Q', 'When did the movers arrive?'],
      ['A', 'At noon.'],
      ['Q', 'What time did they get there?'],
      ['A', 'Noon.'],
      ['Q', 'Once more, when did they show up?']
    ],
    answer: 'asked',
    why: 'Changing the wording does not make it a new question.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e83', diff: 0,
    setting: 'State v. Vega, a noise-ordinance trial. The defense lawyer is cross-examining a neighbor.',
    lines: [
      ['Q', 'Was your window closed?'],
      ['A', 'No, it was open.'],
      ['Q', 'You\'re sure it wasn\'t closed?'],
      ['A', 'It was open.'],
      ['Q', 'So was your window closed or not?']
    ],
    answer: 'asked',
    why: 'The witness has answered every time. The lawyer must move on.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e84', diff: 0,
    setting: 'State v. Ivey, a robbery trial. The prosecutor is questioning a teller.',
    lines: [
      ['Q', 'Did he hand you a note, and was he wearing gloves?']
    ],
    answer: 'compound',
    why: 'Two separate facts are joined in one question.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e85', diff: 0,
    setting: 'Marks v. Elm Street Dental, a malpractice suit. Marks\'s lawyer is questioning a receptionist.',
    lines: [
      ['Q', 'When did she arrive, who greeted her, and how long did she wait?']
    ],
    answer: 'compound',
    why: 'Three questions are bundled together.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e86', diff: 0,
    setting: 'State v. Obi, an assault trial. The defense lawyer is cross-examining a witness.',
    lines: [
      ['Q', 'Were you drinking that night and did you leave before the police came?']
    ],
    answer: 'compound',
    why: 'A single yes or no could not tell the jury which part is true.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e87', diff: 0,
    setting: 'Flores v. Summit Bikes, a defective-bike suit. Flores\'s lawyer is questioning a shop employee.',
    lines: [
      ['Q', 'Did you assemble the bike yourself, and did anyone check the brakes afterward?']
    ],
    answer: 'compound',
    why: 'Assembly and inspection are two different facts that need two questions.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e88', diff: 0,
    setting: 'State v. Hart, a stalking trial. The prosecutor is questioning a doorman.',
    lines: [
      ['Q', 'What was he carrying, and which way did he go?']
    ],
    answer: 'compound',
    why: 'The lawyer should ask about the object and the direction separately.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e89', diff: 0,
    setting: 'Young v. Cedar Apartments, a deposit dispute. Young\'s lawyer is questioning the property manager.',
    lines: [
      ['Q', 'Did you inspect the unit, take photos, and send an itemized list?']
    ],
    answer: 'compound',
    why: 'Three actions are stacked into one question.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'e90', diff: 0,
    setting: 'State v. Burke, a theft-of-tools trial. Nobody claims anyone was hurt.',
    lines: [
      ['C', 'The State offers Exhibit 7, a large photo of a bleeding dog from an unrelated accident on the same street.']
    ],
    answer: 'prejudice', alt: 'relevance',
    why: 'The image would upset the jury while proving nothing about the theft.',
    cite: 'FRE 403'
  },
  {
    id: 'e91', diff: 0,
    setting: 'Ruiz v. Acme Delivery, a dented-car claim. No personal injury is alleged.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 9, a video of Mr. Ruiz\'s children crying about the family car.']
    ],
    answer: 'prejudice', alt: 'relevance',
    why: 'The video is built to stir sympathy and says almost nothing about who dented the car.',
    cite: 'FRE 403'
  },
  {
    id: 'e92', diff: 0,
    setting: 'State v. Moss, a trial for driving with an expired license.',
    lines: [
      ['C', 'The State offers Exhibit 4, graphic photos of a fatal highway crash that Mr. Moss had no part in.']
    ],
    answer: 'prejudice', alt: 'relevance',
    why: 'Shocking images from someone else\'s crash would inflame the jury.',
    cite: 'FRE 403'
  },
  {
    id: 'e93', diff: 0,
    setting: 'Kane v. Holloway, a suit over an unpaid invoice.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 11, a memorial video about Mr. Kane\'s late mother.']
    ],
    answer: 'prejudice', alt: 'relevance',
    why: 'A memorial video pulls on emotion and does not help decide whether an invoice was paid.',
    cite: 'FRE 403'
  },
  {
    id: 'e94', diff: 0,
    setting: 'State v. Amos, a theft trial. The prosecutor is questioning a shopper on direct examination.',
    lines: [
      ['Q', 'Where were you at noon that day?'],
      ['A', 'I was standing by the jewelry counter at Bell\'s.']
    ],
    answer: 'none',
    why: 'An open question about where the witness was is proper direct examination.',
    cite: 'FRE 611',
    traps: {
      leading: 'The question does not suggest any answer.'
    }
  },
  {
    id: 'e95', diff: 0,
    setting: 'Fong v. Ace Towing, a property-damage suit. Fong\'s lawyer is questioning her on direct examination.',
    lines: [
      ['Q', 'What did you see when you walked outside?'],
      ['A', 'I saw a tow truck dragging my car with the brakes still on.']
    ],
    answer: 'none',
    why: 'The witness is describing what she saw herself in answer to an open question.',
    cite: 'FRE 611',
    traps: {
      personal: 'She saw it with her own eyes.'
    }
  },
  {
    id: 'e96', diff: 0,
    setting: 'State v. Gill, an assault trial. The defense lawyer is cross-examining the alleged victim.',
    lines: [
      ['Q', 'You had three beers before the argument, didn\'t you?']
    ],
    answer: 'none',
    why: 'Leading questions are proper on cross-examination, and drinking bears on how well the witness perceived events.',
    cite: 'FRE 611',
    traps: {
      leading: 'This is cross-examination, where leading is allowed.',
      relevance: 'How much the witness drank affects the reliability of the account.'
    }
  },
  {
    id: 'e97', diff: 0,
    setting: 'Pace v. Orchard Market, a slip-and-fall case. Pace\'s lawyer is questioning an employee who mopped that day.',
    lines: [
      ['Q', 'Did you put out a wet-floor sign?'],
      ['A', 'No, I did not.']
    ],
    answer: 'none',
    why: 'The question is direct, relevant and within the employee\'s own knowledge.',
    cite: 'FRE 611'
  },
  {
    id: 'e98', diff: 0,
    setting: 'State v. Orr, a burglary trial. The prosecutor is questioning the homeowner on direct examination.',
    lines: [
      ['Q', 'What was missing when you got home?'],
      ['A', 'My television and my mother\'s ring.']
    ],
    answer: 'none',
    why: 'The homeowner knows what was in her own house, and the question is open.',
    cite: 'FRE 611'
  },
  {
    id: 'e99', diff: 0,
    setting: 'Berg v. Tidewater Marina, a boat-damage suit. Berg\'s lawyer is beginning direct examination.',
    lines: [
      ['Q', 'Would you introduce yourself to the jury?'],
      ['A', 'I\'m Nils Berg. I\'ve lived in Tidewater for nine years.']
    ],
    answer: 'none',
    why: 'Introducing a witness is a routine and proper way to start.',
    cite: 'FRE 611',
    traps: {
      relevance: 'Basic background helps the jury get to know the witness.'
    }
  },
  {
    id: 'e100', diff: 0,
    setting: 'State v. Pena, a hit-and-run trial. The prosecutor is questioning an eyewitness on direct examination.',
    lines: [
      ['Q', 'Could you describe the car you saw?'],
      ['A', 'It was a white pickup with a ladder rack.']
    ],
    answer: 'none',
    why: 'An open question and a first-hand description are exactly what direct examination should look like.',
    cite: 'FRE 611'
  },

  /* ------------------------- MORE MEDIUM ------------------------- */
  {
    id: 'm26', diff: 1,
    setting: 'State v. Albright, a burglary trial. The defense lawyer is cross-examining a neighbor.',
    lines: [
      ['Q', 'You weren\'t wearing your glasses that night, were you?']
    ],
    answer: 'none',
    why: 'Leading questions are proper on cross, and the question goes to how well the witness could see.',
    cite: 'FRE 611',
    traps: {
      leading: 'This is cross-examination, where leading is allowed.',
      relevance: 'Eyesight affects how much weight the account deserves.'
    }
  },
  {
    id: 'm27', diff: 1,
    setting: 'State v. Benton, an assault trial. The prosecutor is questioning the victim on direct.',
    lines: [
      ['Q', 'What did the defendant say to you just before the punch?'],
      ['A', 'He said, \'You\'re going to regret this.\'']
    ],
    answer: 'none',
    why: 'The defendant\'s own words offered against him are not hearsay.',
    cite: 'FRE 801(d)(2)(A)',
    traps: {
      hearsay: 'A statement by the opposing party, offered against that party, is not hearsay.'
    }
  },
  {
    id: 'm28', diff: 1,
    setting: 'Carver v. Lowell Freight, a collision case. Carver\'s lawyer is questioning a police officer who came to the scene.',
    lines: [
      ['Q', 'What did you measure when you arrived?'],
      ['A', 'I measured skid marks forty feet long behind the truck.']
    ],
    answer: 'none',
    why: 'The officer is reporting a measurement he took himself.',
    cite: 'FRE 602',
    traps: {
      opinion: 'He is stating a measurement, not an opinion.',
      hearsay: 'No one else\'s statement is being repeated.'
    }
  },
  {
    id: 'm29', diff: 1,
    setting: 'State v. Dorsey, a theft trial. The prosecutor is questioning a store owner on direct.',
    lines: [
      ['Q', 'Were you the owner of Hillside Corner Market in June?'],
      ['A', 'I was.']
    ],
    answer: 'none',
    why: 'Leading is permitted on undisputed background facts such as ownership of a business.',
    cite: 'FRE 611(c)',
    traps: {
      leading: 'The question leads, but only on a preliminary matter that no one disputes.'
    }
  },
  {
    id: 'm30', diff: 1,
    setting: 'Engel v. Nova Appliances, a kitchen-fire suit. Engel\'s lawyer is questioning Engel.',
    lines: [
      ['Q', 'What did you smell before you saw the flames?'],
      ['A', 'A sharp smell like burning plastic.']
    ],
    answer: 'none',
    why: 'Ordinary witnesses may describe smells from their own experience.',
    cite: 'FRE 602, 701',
    traps: {
      opinion: 'Describing a familiar smell is well within lay experience.'
    }
  },
  {
    id: 'm31', diff: 1,
    setting: 'State v. Farris, a robbery trial. The prosecutor called Farris\'s girlfriend, who the judge agrees is identified with the defense. The prosecutor is on direct.',
    lines: [
      ['Q', 'Farris came home that night with a wad of cash, didn\'t he?']
    ],
    answer: 'none',
    why: 'When a party calls a witness identified with the other side, leading questions are allowed on direct.',
    cite: 'FRE 611(c)(2)',
    traps: {
      leading: 'The witness is identified with the adverse party, so leading is permitted.'
    }
  },
  {
    id: 'm32', diff: 1,
    setting: 'State v. Gaines, a fraud trial. The defense lawyer is cross-examining a key prosecution witness.',
    lines: [
      ['Q', 'The prosecutor agreed to drop your own charges if you testified today, correct?']
    ],
    answer: 'none',
    why: 'A deal with the prosecution goes to bias, which is always a proper subject of cross-examination.',
    cite: 'FRE 611(b)',
    traps: {
      relevance: 'A witness\'s motive to favor one side is relevant to credibility.',
      character: 'This is not about the witness\'s character. It shows a reason to shade testimony.'
    }
  },
  {
    id: 'm33', diff: 1,
    setting: 'Huang v. Stillwater Pools, a construction suit. Huang\'s lawyer is questioning Huang.',
    lines: [
      ['Q', 'What did the company\'s owner tell you about the crack?'],
      ['A', 'He said, \'That\'s our fault. We poured it too thin.\'']
    ],
    answer: 'none',
    why: 'The company owner is speaking for the opposing party, so his admission is not hearsay when offered against the company.',
    cite: 'FRE 801(d)(2)',
    traps: {
      hearsay: 'An admission by the opposing party is not hearsay.',
      opinion: 'An opposing party\'s own admission comes in even if it states a conclusion.'
    }
  },
  {
    id: 'm34', diff: 1,
    setting: 'State v. Irwin, a drunk-driving trial. The prosecutor is questioning a toll booth attendant.',
    lines: [
      ['Q', 'How did the driver seem when he paid?'],
      ['A', 'He dropped his coins twice and his words ran together.']
    ],
    answer: 'none',
    why: 'The attendant is describing what he saw and heard.',
    cite: 'FRE 602'
  },
  {
    id: 'm35', diff: 1,
    setting: 'Jarvis v. Pinecrest HOA, a suit over a falling tree. Jarvis\'s lawyer is questioning the HOA secretary.',
    lines: [
      ['Q', 'Did any resident write to the board about that tree before it fell?'],
      ['A', 'Yes, a resident wrote that it was leaning badly.']
    ],
    answer: 'none',
    why: 'The letter is offered to show the board was warned, not that the tree was in fact leaning.',
    cite: 'FRE 801(c)(2)',
    traps: {
      hearsay: 'Offered to show notice, the letter is not being used to prove its contents are true.'
    }
  },
  {
    id: 'm36', diff: 1,
    setting: 'State v. Kearney, an assault trial. The defense is cross-examining a witness who says he saw everything.',
    lines: [
      ['Q', 'You\'ve been feuding with Mr. Kearney over a property line for years, haven\'t you?']
    ],
    answer: 'none',
    why: 'A long-running feud shows possible bias, which the jury is entitled to weigh.',
    cite: 'FRE 611(b)',
    traps: {
      relevance: 'Bias against a party is relevant to whether the witness should be believed.',
      character: 'The question shows a motive to testify against him, not a character trait.'
    }
  },
  {
    id: 'm37', diff: 1,
    setting: 'State v. Lomax, a car-theft trial. The prosecutor is questioning the victim.',
    lines: [
      ['Q', 'Do you recognize the key ring marked Exhibit 2?'],
      ['A', 'Yes. It\'s mine. It has the brass tag my son engraved.']
    ],
    answer: 'none',
    why: 'A witness can identify her own property by its distinctive features.',
    cite: 'FRE 901(b)(1), 901(b)(4)',
    traps: {
      foundation: 'This testimony is the foundation: the owner recognizes a distinctive item.'
    }
  },
  {
    id: 'm38', diff: 1,
    setting: 'Meyers v. Coastal Ferry, an injury suit. Meyers\'s lawyer is questioning a passenger who was beside her.',
    lines: [
      ['Q', 'How did Ms. Meyers look right after she fell?'],
      ['A', 'She was pale, holding her wrist, and clearly in pain.']
    ],
    answer: 'none',
    why: 'A lay witness may say someone looked to be in pain, based on what she observed.',
    cite: 'FRE 701',
    traps: {
      opinion: 'Recognizing that someone appears hurt takes no special training.',
      personal: 'She was right beside Ms. Meyers.'
    }
  },
  {
    id: 'm39', diff: 1,
    setting: 'State v. Nettles, a burglary trial. The defense is cross-examining a witness who testified she was sure of her identification.',
    lines: [
      ['Q', 'In your statement that night, you told police you never saw his face, didn\'t you?']
    ],
    answer: 'none',
    why: 'Confronting a witness with a prior inconsistent statement is proper impeachment.',
    cite: 'FRE 613',
    traps: {
      hearsay: 'The earlier statement is used to test credibility, not to prove it was true.',
      leading: 'Leading is allowed on cross.'
    }
  },
  {
    id: 'm40', diff: 1,
    setting: 'State v. Oakes, a theft trial. The prosecutor is questioning a clerk whose memory of the date has failed.',
    lines: [
      ['Q', 'Would looking at your own work log help you remember the date?'],
      ['A', 'Yes, I think it would.']
    ],
    answer: 'none',
    why: 'A lawyer may use a writing to refresh a witness\'s memory. The witness then testifies from memory.',
    cite: 'FRE 612',
    traps: {
      leading: 'The question asks whether something would help. It does not suggest the date.',
      hearsay: 'Nothing from the log has been offered for its truth.'
    }
  },
  {
    id: 'm41', diff: 1,
    setting: 'Pratt v. Union Grain, a wage dispute. The defense lawyer is cross-examining Pratt.',
    lines: [
      ['Q', 'You never once complained in writing about your pay, did you?']
    ],
    answer: 'none',
    why: 'The question is leading, which is fine on cross, and asks about a fact that matters to the dispute.',
    cite: 'FRE 611(c), 401',
    traps: {
      argumentative: 'It is pointed, but it asks for a fact the witness can answer yes or no.',
      leading: 'Cross-examination allows leading questions.'
    }
  },
  {
    id: 'm42', diff: 1,
    setting: 'State v. Quintero, an assault trial. The prosecutor is questioning a witness on direct.',
    lines: [
      ['Q', 'How do you know the voice on the phone was the defendant\'s?'],
      ['A', 'We worked the same shift for five years. I heard it daily.']
    ],
    answer: 'none',
    why: 'Familiarity with a voice is enough for a lay witness to identify it.',
    cite: 'FRE 901(b)(5)',
    traps: {
      foundation: 'This answer lays the foundation for the identification.',
      opinion: 'Voice identification based on familiarity is a permitted lay opinion.'
    }
  },
  {
    id: 'm43', diff: 1,
    setting: 'Rhodes v. BlueLine Taxi, a crash case. Rhodes\'s lawyer is questioning the taxi dispatcher.',
    lines: [
      ['Q', 'What did your driver yell over the radio at the moment of impact?'],
      ['A', 'He yelled, \'I ran the red!\'']
    ],
    answer: 'none',
    why: 'The driver is the company\'s employee speaking about his job, and he was also reacting to a startling event.',
    cite: 'FRE 801(d)(2)(D), 803(2)',
    traps: {
      hearsay: 'It is not barred: it is the opposing party\'s employee\'s statement, and an excited utterance too.'
    }
  },
  {
    id: 'm44', diff: 1,
    setting: 'State v. Sayers, a vandalism trial. The prosecutor is questioning a witness about photos she took.',
    lines: [
      ['Q', 'Does Exhibit 6 show your garage door as you found it that morning?'],
      ['A', 'Yes, exactly as I found it.']
    ],
    answer: 'none',
    why: 'The witness confirms the photo fairly and accurately shows what she saw.',
    cite: 'FRE 901(b)(1)',
    traps: {
      foundation: 'She has laid the foundation for the photograph.',
      leading: 'Asking a witness to confirm a photo\'s accuracy is the standard foundation question.'
    }
  },
  {
    id: 'm45', diff: 1,
    setting: 'State v. Tolbert, a theft trial. The prosecutor is questioning a detective.',
    lines: [
      ['Q', 'What did the pawn shop clerk tell you the next week?'],
      ['A', 'She said Tolbert sold her the camera.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'The clerk\'s statement to police is offered to prove Tolbert sold the camera. She needs to testify.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'm46', diff: 1,
    setting: 'Upton v. Larkin, a dog-bite case. Upton\'s lawyer is questioning Upton\'s mother, who did not see the bite.',
    lines: [
      ['Q', 'What did your son tell you the following evening?'],
      ['A', 'He said Larkin\'s dog was off its leash when it bit him.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'A day later, the boy\'s account is an ordinary out-of-court statement offered for its truth.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'm47', diff: 1,
    setting: 'State v. Vickers, an arson trial. The defense lawyer is questioning Vickers\'s friend.',
    lines: [
      ['Q', 'What did Mr. Vickers tell you about that night, a week later?'],
      ['A', 'He told me he was home asleep the whole time.']
    ],
    answer: 'hearsay',
    why: 'The defendant is offering his own earlier denial for its truth. The party-statement rule only helps the opposing side.',
    cite: 'FRE 801(c), 801(d)(2)'
  },
  {
    id: 'm48', diff: 1,
    setting: 'Wade v. Kingsway Markets, a slip case. The defense lawyer is questioning the store manager, who was away that day.',
    lines: [
      ['Q', 'What did your stock clerk tell you about the floor?'],
      ['A', 'He said he had mopped it dry ten minutes before.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'The store is offering its own employee\'s out-of-court statement to prove the floor was dry. A party cannot use its own side\'s statements this way.',
    cite: 'FRE 801(c), 801(d)(2)'
  },
  {
    id: 'm49', diff: 1,
    setting: 'State v. Xiong, an assault trial. The prosecutor offers the written statement a bystander gave police two days later. The bystander is not testifying.',
    lines: [
      ['C', 'The State offers Exhibit 4, the bystander\'s signed statement.']
    ],
    answer: 'hearsay', alt: 'foundation',
    why: 'A written witness statement offered for its truth is hearsay, even if signed.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'm50', diff: 1,
    setting: 'Yates v. Meridian Insurance, a claim dispute. Yates\'s lawyer offers a letter from a friend describing the damage. The friend is not testifying.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 7, a friend\'s letter saying the roof was destroyed by hail.']
    ],
    answer: 'hearsay', alt: 'foundation',
    why: 'The letter is being used as the friend\'s testimony without the friend. It is offered for its truth.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'm51', diff: 1,
    setting: 'State v. Zamora, a theft trial. The defense lawyer is questioning a coworker of the defendant.',
    lines: [
      ['Q', 'What did the night guard tell you a few days later?'],
      ['A', 'He said someone else had a key to the storeroom.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'The guard\'s remark is offered to prove another person had a key. The guard should be called.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'm52', diff: 1,
    setting: 'Ames v. Northgate School, an injury suit. Ames\'s lawyer is questioning a parent who was not there.',
    lines: [
      ['Q', 'How long had the swing been broken?'],
      ['A', 'Another parent mentioned it had been broken since spring.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'The other parent\'s statement is offered to prove how long the swing was broken.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'm53', diff: 1,
    setting: 'State v. Bright, a theft trial. A witness saw Bright near a parked van but saw nothing taken.',
    lines: [
      ['Q', 'What did Bright take from the van?'],
      ['A', 'It was obviously the tools. What else would he want?']
    ],
    answer: 'personal',
    why: 'The witness saw nothing taken. Her answer is an inference from nothing she observed.',
    cite: 'FRE 602'
  },
  {
    id: 'm54', diff: 1,
    setting: 'Crowe v. Delta Dairy, a delivery dispute. Crowe\'s lawyer is questioning a clerk who works the day shift.',
    lines: [
      ['Q', 'What happened to the milk delivered overnight?'],
      ['A', 'The night crew surely left it out on the dock.']
    ],
    answer: 'personal',
    why: 'The day clerk was not present overnight and is guessing.',
    cite: 'FRE 602'
  },
  {
    id: 'm55', diff: 1,
    setting: 'State v. Dell, a hit-and-run trial. The witness says he looked up only after the car was gone.',
    lines: [
      ['Q', 'Did the driver even try to brake?'],
      ['A', 'No way. Drivers like that never brake.']
    ],
    answer: 'personal',
    why: 'He looked up after the car had left, so he cannot know whether it braked.',
    cite: 'FRE 602'
  },
  {
    id: 'm56', diff: 1,
    setting: 'Eaton v. Fairview Clinic, a scheduling dispute. Eaton\'s lawyer is questioning a patient from the waiting room.',
    lines: [
      ['Q', 'Why did the receptionist cancel Mr. Eaton\'s appointment?'],
      ['A', 'She must have been annoyed with him.']
    ],
    answer: 'personal',
    why: 'The witness has no knowledge of the receptionist\'s reasons.',
    cite: 'FRE 602'
  },
  {
    id: 'm57', diff: 1,
    setting: 'State v. Ferris, a break-in trial. The prosecutor is questioning a neighbor who was out of town that week.',
    lines: [
      ['Q', 'Was Ferris\'s truck in the alley on Tuesday night?'],
      ['A', 'I would think so. It\'s usually there.']
    ],
    answer: 'personal',
    why: 'She was out of town. What usually happens is not what she perceived that night.',
    cite: 'FRE 602',
    traps: {
      character: 'A usual parking spot is not a character trait. The problem is she was not there.'
    }
  },
  {
    id: 'm58', diff: 1,
    setting: 'State v. Gable, an assault trial. The prosecutor is questioning a police officer who has not been qualified as an expert.',
    lines: [
      ['Q', 'Based on the splatter pattern, what angle was the blow struck from?']
    ],
    answer: 'opinion',
    why: 'Blood-spatter analysis is expert work and the officer has not been qualified to give it.',
    cite: 'FRE 701-702'
  },
  {
    id: 'm59', diff: 1,
    setting: 'Hobbs v. Ridgeline Auto, a repair dispute. Hobbs\'s lawyer is questioning Hobbs, a schoolteacher.',
    lines: [
      ['Q', 'What caused your transmission to fail?'],
      ['A', 'A defective valve body installed by the shop.']
    ],
    answer: 'opinion',
    why: 'Finding the mechanical cause of a transmission failure takes technical expertise.',
    cite: 'FRE 701-702'
  },
  {
    id: 'm60', diff: 1,
    setting: 'State v. Ingram, a forgery trial. The prosecutor is questioning a bank teller who has never seen Ingram\'s handwriting before.',
    lines: [
      ['Q', 'Comparing these two signatures, were they written by the same person?'],
      ['A', 'Yes, the slant and pressure match.']
    ],
    answer: 'opinion',
    why: 'Comparing unfamiliar signatures by slant and pressure is expert handwriting analysis. A lay witness needs prior familiarity with the writing.',
    cite: 'FRE 701, 901(b)(2)'
  },
  {
    id: 'm61', diff: 1,
    setting: 'Jensen v. Palisade Homes, a mold case. Jensen\'s lawyer is questioning Jensen, who is not a doctor.',
    lines: [
      ['Q', 'What gave you your lung condition?'],
      ['A', 'The mold in the basement. It caused my asthma.']
    ],
    answer: 'opinion',
    why: 'Saying what medically caused a condition requires expert testimony.',
    cite: 'FRE 701-702'
  },
  {
    id: 'm62', diff: 1,
    setting: 'State v. Knox, a shooting trial. The prosecutor is questioning a witness who heard gunfire from indoors. She has no firearms training.',
    lines: [
      ['Q', 'What kind of weapon made that sound?'],
      ['A', 'A nine-millimeter semiautomatic, for sure.']
    ],
    answer: 'opinion', alt: 'personal',
    why: 'Telling a specific weapon apart by sound takes specialized experience that has not been shown.',
    cite: 'FRE 701-702'
  },
  {
    id: 'm63', diff: 1,
    setting: 'Lind v. Apex Scaffolding, a fall case. Lind\'s lawyer is questioning a passerby who is an accountant.',
    lines: [
      ['Q', 'Did the scaffold meet safety code requirements?'],
      ['A', 'No. It violated the code.']
    ],
    answer: 'opinion',
    why: 'An accountant cannot give an opinion on compliance with technical safety codes.',
    cite: 'FRE 701-702'
  },
  {
    id: 'm64', diff: 1,
    setting: 'State v. Mayfield, a theft trial. The defense is cross-examining the store owner.',
    lines: [
      ['Q', 'Your store got a two-star review online for its coffee, didn\'t it?']
    ],
    answer: 'relevance',
    why: 'A coffee review has nothing to do with the theft or the owner\'s truthfulness.',
    cite: 'FRE 401-402'
  },
  {
    id: 'm65', diff: 1,
    setting: 'Nguyen v. Sterling Movers, a damaged-furniture case. The defense is cross-examining Nguyen.',
    lines: [
      ['Q', 'You recently got engaged, didn\'t you?']
    ],
    answer: 'relevance',
    why: 'An engagement does not make the damage claim more or less likely.',
    cite: 'FRE 401-402'
  },
  {
    id: 'm66', diff: 1,
    setting: 'State v. Ochoa, a trespass trial. The prosecutor is questioning a groundskeeper.',
    lines: [
      ['Q', 'Have you ever won a fishing tournament?']
    ],
    answer: 'relevance',
    why: 'Fishing has nothing to do with whether anyone trespassed.',
    cite: 'FRE 401-402'
  },
  {
    id: 'm67', diff: 1,
    setting: 'Pohl v. Citywide Cable, a billing suit. Pohl\'s lawyer is questioning a company technician.',
    lines: [
      ['Q', 'Where did you attend high school, and did you enjoy it?']
    ],
    answer: 'relevance', alt: 'compound',
    why: 'Whether the technician enjoyed high school has no bearing on a disputed bill. It is also two questions at once.',
    cite: 'FRE 401-402'
  },
  {
    id: 'm68', diff: 1,
    setting: 'State v. Rakes, an assault trial over a fight at a ball game. The prosecutor is cross-examining a defense witness.',
    lines: [
      ['Q', 'You rent your apartment rather than own it, don\'t you?']
    ],
    answer: 'relevance',
    why: 'Renting or owning tells the jury nothing about the fight or the witness\'s honesty.',
    cite: 'FRE 401-402'
  },
  {
    id: 'm69', diff: 1,
    setting: 'State v. Sutter, a drug trial. The officer who seized the bag has not testified, and no one has said where it has been since.',
    lines: [
      ['C', 'The State offers Exhibit 1, a bag of white powder.']
    ],
    answer: 'foundation',
    why: 'Without testimony tracing the bag from seizure to court, nothing shows it is the same item.',
    cite: 'FRE 901'
  },
  {
    id: 'm70', diff: 1,
    setting: 'Teller v. Vantage Bank, a fraud claim. No witness has said who took this screenshot or from what account.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 8, a screenshot of a bank app.']
    ],
    answer: 'foundation',
    why: 'Someone must testify what the screenshot shows and that it is accurate.',
    cite: 'FRE 901'
  },
  {
    id: 'm71', diff: 1,
    setting: 'State v. Ulrich, a harassment trial. A printed social media message bears Ulrich\'s name. No one has connected the account to him.',
    lines: [
      ['C', 'The State offers Exhibit 3, the printed message.']
    ],
    answer: 'foundation',
    why: 'A name on an account is not enough by itself. There must be some showing that Ulrich sent it.',
    cite: 'FRE 901',
    traps: {
      hearsay: 'If Ulrich wrote it, it is his own statement. The first hurdle is showing that he did.'
    }
  },
  {
    id: 'm72', diff: 1,
    setting: 'Vance v. Orchard Foods, a contamination suit. The witness has never seen the jar before today.',
    lines: [
      ['Q', 'Is this the jar that was in the plaintiff\'s kitchen?'],
      ['A', 'I\'ve never seen that jar until just now.']
    ],
    answer: 'foundation', alt: 'personal',
    why: 'The witness cannot identify the jar, so nothing ties it to the case. Offering it through her would fail.',
    cite: 'FRE 901'
  },
  {
    id: 'm73', diff: 1,
    setting: 'State v. Winslow, a theft trial. A witness says she once saw a receipt like this but cannot say whether this is that one or where it came from.',
    lines: [
      ['C', 'The State offers Exhibit 5, a store receipt.']
    ],
    answer: 'foundation',
    why: 'The witness cannot say what this particular document is.',
    cite: 'FRE 901'
  },
  {
    id: 'm74', diff: 1,
    setting: 'Xavier v. Lakeshore Gym, a membership dispute. The witness says she does not know whose initials are on the form and has never seen the person write.',
    lines: [
      ['Q', 'Tell the jury that these initials belong to Mr. Xavier.']
    ],
    answer: 'foundation', alt: 'leading',
    why: 'Nothing shows she can recognize his initials.',
    cite: 'FRE 901'
  },
  {
    id: 'm75', diff: 1,
    setting: 'State v. Yancey, a burglary trial. No witness has said when or where the footprint cast was made.',
    lines: [
      ['C', 'The State offers Exhibit 9, a plaster cast of a shoe print.']
    ],
    answer: 'foundation',
    why: 'The person who made the cast, or someone who saw it made, must say what it is.',
    cite: 'FRE 901'
  },
  {
    id: 'm76', diff: 1,
    setting: 'State v. Zeller, a theft trial. The prosecutor is questioning a former boss. The defense has offered no character evidence.',
    lines: [
      ['Q', 'Why did you fire Mr. Zeller from your company three years ago?'],
      ['A', 'He was pocketing petty cash.']
    ],
    answer: 'character',
    why: 'An earlier theft is being used to suggest Zeller is a thief and did it again.',
    cite: 'FRE 404'
  },
  {
    id: 'm77', diff: 1,
    setting: 'State v. Abbott, an assault trial. The prosecutor is cross-examining the defendant, who testified only about where he was.',
    lines: [
      ['Q', 'You\'ve been in bar fights before, haven\'t you?']
    ],
    answer: 'character',
    why: 'Past fights are offered to show Abbott is violent. That is the propensity reasoning the rule forbids.',
    cite: 'FRE 404'
  },
  {
    id: 'm78', diff: 1,
    setting: 'Barton v. Coleman, a car crash case. Barton\'s lawyer is cross-examining Coleman.',
    lines: [
      ['Q', 'You\'re known around town as a reckless driver, aren\'t you?']
    ],
    answer: 'character',
    why: 'In a civil case, a reputation for reckless driving cannot prove carelessness on this day.',
    cite: 'FRE 404'
  },
  {
    id: 'm79', diff: 1,
    setting: 'State v. Castro, a fraud trial. The prosecutor is questioning a former neighbor on direct. The defense has offered no character evidence.',
    lines: [
      ['Q', 'What is Mr. Castro\'s reputation for honesty on your street?']
    ],
    answer: 'character',
    why: 'The State cannot introduce the defendant\'s bad reputation before he puts his character in issue.',
    cite: 'FRE 404'
  },
  {
    id: 'm80', diff: 1,
    setting: 'Duarte v. Elm Cafe, a slip case. The cafe\'s lawyer is cross-examining Duarte.',
    lines: [
      ['Q', 'You\'ve filed lawsuits against three other restaurants, haven\'t you? So you\'re the suing type.']
    ],
    answer: 'character', alt: 'argumentative',
    why: 'The lawyer asks the jury to infer that Duarte is a habitual claimant and is faking this time.',
    cite: 'FRE 404'
  },
  {
    id: 'm81', diff: 1,
    setting: 'State v. Engle, a shoplifting trial. The prosecutor is questioning a clerk from a different store. No permitted purpose such as identity or intent has been raised.',
    lines: [
      ['Q', 'Did you catch Ms. Engle shoplifting at your store last year?'],
      ['A', 'Yes, she took a scarf.']
    ],
    answer: 'character',
    why: 'A separate incident is being used only to show a habit of shoplifting. A single past theft is not a routine habit.',
    cite: 'FRE 404(b)(1)'
  },
  {
    id: 'm82', diff: 1,
    setting: 'State v. Falk, a vandalism trial. The defense is questioning a friend of Falk who wants to describe three specific good deeds to show Falk would never vandalize.',
    lines: [
      ['Q', 'Tell us about the time Mr. Falk returned a lost wallet.']
    ],
    answer: 'character', alt: 'relevance',
    why: 'A defendant may offer a pertinent trait, but on direct only through reputation or opinion, not specific good deeds.',
    cite: 'FRE 404(a), 405(a)'
  },
  {
    id: 'm83', diff: 1,
    setting: 'State v. Gordon, a robbery trial. The prosecutor is conducting redirect of a friendly witness.',
    lines: [
      ['Q', 'And the reason you hesitated is that you were frightened, correct?']
    ],
    answer: 'leading',
    why: 'Redirect is still the calling lawyer\'s examination, so suggesting the explanation is improper.',
    cite: 'FRE 611(c)'
  },
  {
    id: 'm84', diff: 1,
    setting: 'Hanna v. Ridge Dental, a billing dispute. The defense lawyer is questioning its own office manager on direct.',
    lines: [
      ['Q', 'You explained the full price to her before treatment, didn\'t you?']
    ],
    answer: 'leading',
    why: 'The defense is questioning its own witness, so it cannot supply the answer on a disputed point.',
    cite: 'FRE 611(c)'
  },
  {
    id: 'm85', diff: 1,
    setting: 'State v. Ito, an assault trial. The defense lawyer is questioning the defense\'s own eyewitness.',
    lines: [
      ['Q', 'The other man swung first, isn\'t that right?']
    ],
    answer: 'leading',
    why: 'On direct of its own witness, the defense cannot put the key fact in her mouth.',
    cite: 'FRE 611(c)'
  },
  {
    id: 'm86', diff: 1,
    setting: 'Jolly v. Trail Outfitters, a gear-failure suit. Jolly\'s lawyer is questioning Jolly\'s climbing partner on direct.',
    lines: [
      ['Q', 'The strap snapped before he ever leaned on it, right?']
    ],
    answer: 'leading',
    why: 'The lawyer is narrating the disputed event. Ask what the witness saw happen to the strap.',
    cite: 'FRE 611(c)'
  },
  {
    id: 'm87', diff: 1,
    setting: 'State v. Kirk, a theft trial. The prosecutor is questioning the victim on direct.',
    lines: [
      ['Q', 'You would never have given him permission to borrow the bike, would you?']
    ],
    answer: 'leading',
    why: 'Lack of permission is an element of the case, and the question dictates the answer.',
    cite: 'FRE 611(c)'
  },
  {
    id: 'm88', diff: 1,
    setting: 'Lamb v. Shoreline Rentals, a deposit dispute. The defense is questioning its own employee on direct.',
    lines: [
      ['Q', 'The apartment was filthy when she moved out, wasn\'t it?']
    ],
    answer: 'leading',
    why: 'The central dispute is being answered by the lawyer.',
    cite: 'FRE 611(c)'
  },
  {
    id: 'm89', diff: 1,
    setting: 'State v. Maddox, a burglary trial. The defense is cross-examining a witness.',
    lines: [
      ['Q', 'You were on your phone, facing the other way, and listening to music, correct?']
    ],
    answer: 'compound',
    why: 'Three separate assertions are bundled. A yes or no would be unclear.',
    cite: 'FRE 611(a)',
    traps: {
      leading: 'Leading is fine on cross. The problem is the stack of assertions.'
    }
  },
  {
    id: 'm90', diff: 1,
    setting: 'Neal v. Coastline Bank, an overdraft case. Neal\'s lawyer is questioning a bank officer.',
    lines: [
      ['Q', 'Did the bank send a notice, and if so did it go to the right address, and did she open it?']
    ],
    answer: 'compound',
    why: 'Three questions are chained together.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'm91', diff: 1,
    setting: 'State v. Oyen, a trespass trial. The prosecutor is questioning a farmer.',
    lines: [
      ['Q', 'Did you post signs around the field and tell him to leave?']
    ],
    answer: 'compound',
    why: 'Posting signs and telling him to leave are separate facts that need separate answers.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'm92', diff: 1,
    setting: 'Pace v. Delgado, a contract case. Delgado\'s lawyer is cross-examining Pace.',
    lines: [
      ['Q', 'So we\'re all supposed to believe you simply forgot to read a two-page contract?']
    ],
    answer: 'argumentative',
    why: 'The lawyer is arguing the point to the jury instead of asking what Pace read.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'm93', diff: 1,
    setting: 'State v. Rusk, an assault trial. The defense is cross-examining the complaining witness.',
    lines: [
      ['Q', 'Your story gets better every time you tell it, doesn\'t it?']
    ],
    answer: 'argumentative',
    why: 'This comments on the testimony and asks for no concrete fact. A proper question would point to a specific change.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'm94', diff: 1,
    setting: 'State v. Stone, a theft trial. The prosecutor is cross-examining the defendant.',
    lines: [
      ['Q', 'Come on. Even you don\'t believe that, do you?']
    ],
    answer: 'argumentative',
    why: 'The question taunts the witness.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'm95', diff: 1,
    setting: 'State v. Todd, a robbery trial. The prosecutor is questioning a witness on direct.',
    lines: [
      ['Q', 'Did you see his face?'],
      ['A', 'Yes, clearly.'],
      ['Q', 'You saw his face?'],
      ['A', 'Yes.'],
      ['Q', 'Tell the jury again whether you saw his face.']
    ],
    answer: 'asked',
    why: 'The point has been made. Repeating it on direct only bolsters by repetition.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'm96', diff: 1,
    setting: 'Urban v. Keystone Lift, an injury case. Urban\'s lawyer is cross-examining the maintenance chief.',
    lines: [
      ['Q', 'Was the lift inspected in May?'],
      ['A', 'No.'],
      ['Q', 'Not inspected?'],
      ['A', 'Correct, it was not.'],
      ['Q', 'So I ask you, was it inspected in May?']
    ],
    answer: 'asked',
    why: 'The witness has answered twice with no ambiguity.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'm97', diff: 1,
    setting: 'State v. Vogel, an arson trial. The defense is cross-examining a witness.',
    lines: [
      ['Q', 'Did you smell gasoline?'],
      ['A', 'No.'],
      ['Q', 'You didn\'t smell any gasoline?'],
      ['A', 'I did not.'],
      ['Q', 'So, gasoline: did you smell it?']
    ],
    answer: 'asked',
    why: 'A lawyer may not keep circling a clear answer.',
    cite: 'FRE 611(a)'
  },
  {
    id: 'm98', diff: 1,
    setting: 'State v. Ward, an assault trial. Identity is the only issue; the injuries are not disputed.',
    lines: [
      ['C', 'The State offers Exhibits 5 through 12, close-up surgical photos of the victim\'s wounds.']
    ],
    answer: 'prejudice', alt: 'relevance',
    why: 'The photos do nothing to show who did it, and their gore risks an emotional verdict.',
    cite: 'FRE 403'
  },
  {
    id: 'm99', diff: 1,
    setting: 'Xu v. Bolt Couriers, a collision case. Fault is the only contested issue.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 15, a twenty-minute video of Ms. Xu\'s painful physical therapy sessions.']
    ],
    answer: 'prejudice', alt: 'relevance',
    why: 'The video cannot show who caused the crash and is likely to sway the jury through sympathy.',
    cite: 'FRE 403'
  },
  {
    id: 'm100', diff: 1,
    setting: 'State v. York, a fraud trial. The charge involves only false invoices.',
    lines: [
      ['C', 'The State offers Exhibit 20, photos of York posing with rifles at a hunting lodge.']
    ],
    answer: 'prejudice', alt: 'relevance',
    why: 'Gun photos could alarm jurors and say nothing about invoices.',
    cite: 'FRE 403'
  },

  /* ------------------------- MORE HARD ------------------------- */
  {
    id: 'h26', diff: 2,
    setting: 'State v. Arden, an assault trial. The prosecutor is questioning an emergency room nurse about what the patient said while being treated.',
    lines: [
      ['Q', 'What did he tell you so that you could treat him?'],
      ['A', 'He said, \'My ribs hurt when I breathe. I was kicked about an hour ago.\'']
    ],
    answer: 'none',
    why: 'Statements made for medical diagnosis or treatment, including symptoms and how they were caused, are a hearsay exception.',
    cite: 'FRE 803(4)',
    traps: {
      hearsay: 'It is an out-of-court statement, but it was made to get treatment and describes symptoms and their cause.'
    }
  },
  {
    id: 'h27', diff: 2,
    setting: 'State v. Beck, a homicide trial. The issue is whether the victim left town. The prosecutor is questioning the victim\'s sister, and the victim cannot testify.',
    lines: [
      ['Q', 'What did your brother say on the morning he disappeared?'],
      ['A', 'He said, \'I\'m driving to Elkton tonight.\'']
    ],
    answer: 'none',
    why: 'A statement of the speaker\'s own present intention is admissible to show he later acted on it.',
    cite: 'FRE 803(3)',
    traps: {
      hearsay: 'A then-existing plan is a state of mind, which is an exception to the hearsay rule.'
    }
  },
  {
    id: 'h28', diff: 2,
    setting: 'Cano v. Ridley, a car accident case. The witness wrote down a license plate the same minute, but now cannot remember it even after looking at her note.',
    lines: [
      ['Q', 'Did you write the number down while it was fresh in your mind?'],
      ['A', 'Yes.'],
      ['Q', 'Was your note accurate?'],
      ['A', 'Yes, but I still can\'t remember the number.'],
      ['C', 'May the witness read the note to the jury?']
    ],
    answer: 'none',
    why: 'This is recorded recollection: she once knew it, recorded it while fresh and accurately, and now cannot recall. The note may be read aloud.',
    cite: 'FRE 803(5)',
    traps: {
      hearsay: 'The note is out of court, but every element of recorded recollection has been met.'
    }
  },
  {
    id: 'h29', diff: 2,
    setting: 'Doyle Supply v. Kemper, a payment dispute. The bookkeeper has described how every payment is entered into the ledger when received, as a regular practice.',
    lines: [
      ['Q', 'Did you search the ledger for a payment from Kemper in May?'],
      ['A', 'I did. There is no entry at all.']
    ],
    answer: 'none',
    why: 'The absence of an entry in a regularly kept record may be used to show the event did not happen.',
    cite: 'FRE 803(7)',
    traps: {
      personal: 'She searched the ledger herself.',
      hearsay: 'A rule specifically allows evidence that a regular record contains no such entry.'
    }
  },
  {
    id: 'h30', diff: 2,
    setting: 'Ebert v. State Highway Contractor, a civil injury suit. Ebert offers a certified report from a state agency with the agency\'s factual findings from its legally authorized investigation. Nothing suggests it is untrustworthy.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 3, the certified agency report.']
    ],
    answer: 'none',
    why: 'In a civil case, factual findings from a legally authorized public investigation are admissible, and a certified copy authenticates itself.',
    cite: 'FRE 803(8)(A)(iii), 902(4)',
    traps: {
      hearsay: 'The public records exception covers these findings in a civil case.',
      foundation: 'A certified public record is self-authenticating.'
    }
  },
  {
    id: 'h31', diff: 2,
    setting: 'Farber v. Lang, a boundary dispute. A historical society archivist testifies that a land survey dated 1952 was found in the county archive, where such papers are kept, and looks unaltered.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 2, the 1952 survey.']
    ],
    answer: 'none',
    why: 'An old document found where it should be and free of suspicion is authenticated, and statements in documents made before 1998 fall within the ancient documents exception.',
    cite: 'FRE 803(16), 901(b)(8)',
    traps: {
      hearsay: 'Documents prepared before January 1, 1998, with established authenticity, are a hearsay exception.',
      foundation: 'Age, location and condition satisfy the ancient document method.'
    }
  },
  {
    id: 'h32', diff: 2,
    setting: 'Gorman v. Silo Grain Co., a contract damages case. A grain broker testifies that everyone in the trade relies on a published daily price list.',
    lines: [
      ['Q', 'What price did that published list show for corn on June 3?'],
      ['A', 'Four dollars and ten cents a bushel.']
    ],
    answer: 'none',
    why: 'Market quotations and published compilations that people in the trade rely on are a hearsay exception.',
    cite: 'FRE 803(17)',
    traps: {
      hearsay: 'A published market list relied on in the trade is excepted from the hearsay rule.'
    }
  },
  {
    id: 'h33', diff: 2,
    setting: 'Hsu v. Dr. Molina, a malpractice case. The defense expert has agreed that a particular surgical textbook is a reliable authority. Hsu\'s lawyer is cross-examining him.',
    lines: [
      ['Q', 'Doesn\'t that textbook say the clamp should never be left in place that long?']
    ],
    answer: 'none',
    why: 'A passage from a treatise established as reliable may be read to an expert on cross-examination.',
    cite: 'FRE 803(18)',
    traps: {
      hearsay: 'The learned treatise exception allows the statement to be read into evidence through an expert.',
      leading: 'This is cross-examination.'
    }
  },
  {
    id: 'h34', diff: 2,
    setting: 'Irby v. Nolan, a civil suit for assault. Nolan was earlier convicted of felony assault for the same punch. Irby offers the certified judgment.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 1, the certified judgment of conviction.']
    ],
    answer: 'none',
    why: 'A final felony conviction may be used in a later civil case to prove a fact essential to the judgment.',
    cite: 'FRE 803(22), 902(4)',
    traps: {
      hearsay: 'A rule specifically excepts felony judgments.',
      character: 'The conviction is for this very punch, not some other act used to show a tendency.'
    }
  },
  {
    id: 'h35', diff: 2,
    setting: 'State v. Jacobs, a retrial for robbery. A witness has died since the first trial, where Jacobs\'s lawyer cross-examined him fully.',
    lines: [
      ['C', 'The State asks to read the witness\'s sworn testimony from the first trial.']
    ],
    answer: 'none',
    why: 'Former testimony is admissible when the witness is unavailable and the other side had a chance and similar motive to examine him.',
    cite: 'FRE 804(b)(1)',
    traps: {
      hearsay: 'The former testimony exception applies: the witness is dead and was cross-examined.'
    }
  },
  {
    id: 'h36', diff: 2,
    setting: 'Keene v. Brody, a civil suit over a warehouse fire. A man who has since died once told a friend, \'I\'m the one who set that fire, not Brody.\' Brody\'s lawyer is questioning the friend.',
    lines: [
      ['Q', 'What did he tell you about the fire?'],
      ['A', 'He said he set it himself and Brody had nothing to do with it.']
    ],
    answer: 'none',
    why: 'A statement so against the speaker\'s own interest that a reasonable person would not make it unless true is admissible when the speaker is unavailable.',
    cite: 'FRE 804(b)(3)',
    traps: {
      hearsay: 'A dead declarant\'s confession of arson is a statement against interest.'
    }
  },
  {
    id: 'h37', diff: 2,
    setting: 'State v. Lasko, an assault trial. The judge has found that Lasko threatened the victim so she would not appear, and she has not. The prosecutor is questioning her neighbor.',
    lines: [
      ['Q', 'What had she told you about the assault before she vanished?'],
      ['A', 'She said Lasko hit her with a chair.']
    ],
    answer: 'none',
    why: 'A party who wrongfully causes a witness to be unavailable forfeits the hearsay objection to that witness\'s statements.',
    cite: 'FRE 804(b)(6)',
    traps: {
      hearsay: 'Lasko lost the hearsay objection by procuring her absence.'
    }
  },
  {
    id: 'h38', diff: 2,
    setting: 'State v. Mohr, a theft trial. A witness testifies she did not see Mohr take anything. At a grand jury hearing she swore that she did. She is on the stand, can be cross-examined, and has just been declared hostile.',
    lines: [
      ['Q', 'Didn\'t you testify under oath to the grand jury that you saw him take the cash?']
    ],
    answer: 'none',
    why: 'A prior inconsistent statement given under oath at a proceeding is not hearsay, so it can be used for its truth. The calling party may impeach its own witness.',
    cite: 'FRE 607, 801(d)(1)(A)',
    traps: {
      hearsay: 'A sworn prior inconsistent statement from a proceeding is defined as non-hearsay.',
      leading: 'The witness has turned adverse on this point, and confronting her with sworn testimony is proper impeachment.'
    }
  },
  {
    id: 'h39', diff: 2,
    setting: 'Nolte v. Brightline, an injury suit. On cross, the defense suggested Nolte\'s witness invented her account after Nolte promised her money last month. On redirect:',
    lines: [
      ['Q', 'What did you tell your supervisor on the day of the accident, months before that alleged promise?'],
      ['A', 'The same thing: the guard rail gave way.']
    ],
    answer: 'none',
    why: 'A consistent statement made before the alleged motive arose may rebut a charge of recent fabrication.',
    cite: 'FRE 801(d)(1)(B)',
    traps: {
      hearsay: 'A prior consistent statement used to rebut recent fabrication is non-hearsay.',
      asked: 'Redirect is answering an attack raised on cross.'
    }
  },
  {
    id: 'h40', diff: 2,
    setting: 'State v. Orozco, a robbery trial. The victim is on the stand and subject to cross-examination. A detective has already described the photo lineup procedure.',
    lines: [
      ['Q', 'Which photo did you pick out two days after the robbery?'],
      ['A', 'Number four. That was the man who took my bag.']
    ],
    answer: 'none',
    why: 'An earlier identification of a person the witness perceived is not hearsay when the witness testifies and can be cross-examined.',
    cite: 'FRE 801(d)(1)(C)',
    traps: {
      hearsay: 'Prior identifications are defined as non-hearsay.'
    }
  },
  {
    id: 'h41', diff: 2,
    setting: 'Pryor v. Hatch, a debt case. Pryor is testifying that he told Hatch, \'You owe me nine thousand dollars.\'',
    lines: [
      ['Q', 'How did Hatch respond when you said that to him?'],
      ['A', 'He nodded and said, \'I know, I\'ll get it to you.\'']
    ],
    answer: 'none',
    why: 'Hatch is the opposing party. His own words and conduct accepting the statement are admissible against him.',
    cite: 'FRE 801(d)(2)(A)-(B)',
    traps: {
      hearsay: 'A party\'s own statement and adoption of another\'s statement are non-hearsay when offered against him.'
    }
  },
  {
    id: 'h42', diff: 2,
    setting: 'Quade v. Metro Fence, a suit about whether a contract was formed. Quade\'s lawyer is questioning a bystander to the deal.',
    lines: [
      ['Q', 'What did the company\'s owner say to Quade at the counter?'],
      ['A', 'He said, \'I\'ll build the fence for two thousand dollars.\'']
    ],
    answer: 'none',
    why: 'The words of an offer have legal effect just by being spoken. They are not offered to prove that any fact they assert is true.',
    cite: 'FRE 801(c)',
    traps: {
      hearsay: 'An offer is a verbal act. It matters that it was said, not whether it was true.'
    }
  },
  {
    id: 'h43', diff: 2,
    setting: 'Rasmussen v. Beale, a defamation suit. Rasmussen\'s lawyer is questioning a customer. Rasmussen says the statement was false.',
    lines: [
      ['Q', 'What did Mr. Beale say about Rasmussen\'s bakery?'],
      ['A', 'He said, \'They put sawdust in the bread.\'']
    ],
    answer: 'none',
    why: 'In a defamation case, the statement is offered to show it was made. Rasmussen is certainly not offering it as true.',
    cite: 'FRE 801(c)',
    traps: {
      hearsay: 'The words are the alleged wrong itself, not evidence that the bread contains sawdust.'
    }
  },
  {
    id: 'h44', diff: 2,
    setting: 'State v. Sorensen, a jewelry store robbery. The defendant denies being the robber. The State gave proper notice and is questioning a guard who watched him commit an earlier break-in.',
    lines: [
      ['Q', 'How did he get into the display case that earlier time?'],
      ['A', 'He cut a neat circle using a suction cup, then taped it so it would not fall.']
    ],
    answer: 'none',
    why: 'Another act is admissible for a purpose other than propensity, such as identity through a distinctive method.',
    cite: 'FRE 404(b)(2)-(3)',
    traps: {
      character: 'It is not offered to show he is a criminal type but to identify him by a signature method.',
      prejudice: 'It is damaging but highly probative on the disputed issue of identity.'
    }
  },
  {
    id: 'h45', diff: 2,
    setting: 'State v. Tibbs, a fraud trial. Tibbs says the false billing was an honest one-time mistake. The State gave proper notice of this evidence.',
    lines: [
      ['Q', 'Did Tibbs send you the same kind of double invoice the year before?'],
      ['A', 'He did, and I told him then that it was double billing.']
    ],
    answer: 'none',
    why: 'A similar earlier act can show knowledge, intent and absence of mistake, which Tibbs has put in dispute.',
    cite: 'FRE 404(b)(2)-(3)',
    traps: {
      character: 'The purpose is to rebut the claim of innocent mistake, not to show a bad character.'
    }
  },
  {
    id: 'h46', diff: 2,
    setting: 'Ulmer v. Parcel Pro, a crash case. The issue is whether the driver stopped at the depot exit. A dispatcher has watched the same driver leave that exit hundreds of times.',
    lines: [
      ['Q', 'What does he do every single time he reaches that exit?'],
      ['A', 'Without fail, he stops and taps his horn twice.']
    ],
    answer: 'none',
    why: 'A consistent, specific, repeated response to a particular situation is habit, which is admissible to show conduct on this occasion.',
    cite: 'FRE 406',
    traps: {
      character: 'Habit is different from character: it is a specific routine, not a general trait like carefulness.',
      personal: 'The dispatcher has watched it hundreds of times.'
    }
  },
  {
    id: 'h47', diff: 2,
    setting: 'Valdez v. Harbor Pier Co., a fall on a dock. The company\'s engineer just testified that no handrail could possibly have been added. Valdez\'s lawyer is cross-examining him.',
    lines: [
      ['Q', 'In fact, you installed a handrail there one month later, didn\'t you?']
    ],
    answer: 'none',
    why: 'Later repairs cannot prove negligence, but they may be used to show feasibility once the defendant disputes it.',
    cite: 'FRE 407',
    traps: {
      relevance: 'The later handrail directly contradicts the claim that one could not be installed.',
      prejudice: 'The company opened the issue by denying feasibility.'
    }
  },
  {
    id: 'h48', diff: 2,
    setting: 'Wirth v. Cobalt Towing, an injury suit. Cobalt denies owning the truck involved. Wirth\'s lawyer offers Cobalt\'s insurance policy.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 6, Cobalt\'s insurance policy listing this truck, to prove Cobalt owned it.']
    ],
    answer: 'none',
    why: 'Insurance cannot prove negligence, but it may prove a different point such as ownership or control. The policy was produced by Cobalt and is not disputed as genuine.',
    cite: 'FRE 411',
    traps: {
      relevance: 'Ownership is disputed, so the policy listing is relevant for that purpose.',
      prejudice: 'The rule itself permits proof of insurance to show ownership.'
    }
  },
  {
    id: 'h49', diff: 2,
    setting: 'State v. Xander, an assault trial. A defense witness testified for Xander. The witness was convicted of felony perjury three years ago. The prosecutor is cross-examining.',
    lines: [
      ['Q', 'You were convicted of perjury three years ago, weren\'t you?']
    ],
    answer: 'none',
    why: 'A conviction for a crime involving a dishonest act or false statement must be admitted to impeach a witness, subject to the time limit.',
    cite: 'FRE 609(a)(2)',
    traps: {
      character: 'This is a permitted attack on a witness\'s truthfulness.',
      prejudice: 'For crimes of dishonesty the court does not weigh prejudice under this rule.',
      relevance: 'A perjury conviction bears directly on credibility.'
    }
  },
  {
    id: 'h50', diff: 2,
    setting: 'Yoder v. Quill Publishing, a contract case. Yoder\'s witness took the stand, and the defense has a good-faith basis for the next question on cross.',
    lines: [
      ['Q', 'You lied about having a degree on your job application last year, didn\'t you?']
    ],
    answer: 'none',
    why: 'On cross, a witness may be asked about specific instances that bear on truthfulness. Outside proof of the lie would not be allowed, but the question is.',
    cite: 'FRE 608(b)',
    traps: {
      character: 'A witness\'s truthfulness may be tested on cross with specific instances.',
      relevance: 'Honesty of a testifying witness is relevant.'
    }
  },
  {
    id: 'h51', diff: 2,
    setting: 'Zielinski v. Grant, a fire damage case. A qualified fire engineer testifies for Zielinski and explains that experts in her field rely on laboratory reports like this one.',
    lines: [
      ['Q', 'Relying partly on the lab\'s findings, what is your opinion on where the fire began?'],
      ['A', 'At the space heater in the back room.']
    ],
    answer: 'none',
    why: 'An expert may base an opinion on information experts in the field reasonably rely on, even if that information would not itself be admissible.',
    cite: 'FRE 702, 703',
    traps: {
      hearsay: 'The expert is giving her own opinion, and the rules let her rely on such data.',
      personal: 'Experts do not need first-hand knowledge of everything they rely on.'
    }
  },
  {
    id: 'h52', diff: 2,
    setting: 'Abara v. Crane Works, a defective product case. A qualified engineer is testifying for Abara.',
    lines: [
      ['Q', 'In your opinion, was the hook defectively designed?'],
      ['A', 'Yes. The latch could not hold a shifting load.']
    ],
    answer: 'none',
    why: 'An opinion is not objectionable just because it addresses an ultimate issue the jury must decide.',
    cite: 'FRE 702, 704(a)',
    traps: {
      opinion: 'A qualified expert may give this opinion, even on an ultimate issue in a civil case.'
    }
  },
  {
    id: 'h53', diff: 2,
    setting: 'Bell v. Ortiz Catering, a suit over a burned kitchen. The judge has ruled the catering company\'s manager is the adverse party\'s witness, called by Bell on direct.',
    lines: [
      ['Q', 'Your staff left the burner on when they went out to smoke, didn\'t they?']
    ],
    answer: 'none',
    why: 'A party that calls a witness identified with the other side may use leading questions.',
    cite: 'FRE 611(c)(2)',
    traps: {
      leading: 'Leading is allowed because the witness is identified with the adverse party.',
      compound: 'It describes one event in one breath and can be answered cleanly.'
    }
  },
  {
    id: 'h54', diff: 2,
    setting: 'State v. Cray, a shooting trial. A witness who spoke with Cray on the night in question has never been qualified as an expert.',
    lines: [
      ['Q', 'Did he seem calm or upset when you spoke?'],
      ['A', 'Very upset. He was shouting and pacing.']
    ],
    answer: 'none',
    why: 'A lay witness may describe another person\'s apparent emotional state from what she saw and heard.',
    cite: 'FRE 701',
    traps: {
      opinion: 'Calm or upset is an everyday observation.',
      personal: 'She spoke with him herself.'
    }
  },
  {
    id: 'h55', diff: 2,
    setting: 'State v. Dagg, an assault trial. The State offers the arresting officer\'s written report of what he observed. The officer is not testifying.',
    lines: [
      ['C', 'The State offers Exhibit 2, the police report.']
    ],
    answer: 'hearsay', alt: 'foundation',
    why: 'In a criminal case, the public records exception does not let the prosecution use police observations in place of the officer\'s testimony.',
    cite: 'FRE 802, 803(8)(A)(ii)',
    traps: {
      none: 'Public records are often admissible, but not police observations offered against a criminal defendant.'
    }
  },
  {
    id: 'h56', diff: 2,
    setting: 'State v. Ebling, an attempted murder trial. Two days after the shooting, the victim lay calm in a hospital bed, sure he was dying. He survived, but has since moved abroad and cannot be found. The prosecutor is questioning his nurse.',
    lines: [
      ['Q', 'What did he say when he thought he was dying?'],
      ['A', 'He said, \'Ebling shot me.\'']
    ],
    answer: 'hearsay',
    why: 'The dying declaration exception covers homicide prosecutions and civil cases, not an attempted murder prosecution.',
    cite: 'FRE 804(b)(2)',
    traps: {
      none: 'He believed he was dying, but the exception is not available in this kind of criminal case.'
    }
  },
  {
    id: 'h57', diff: 2,
    setting: 'Ferrer v. Lowell, a car accident case. The witness remembers the events well and testifies fully. Her lawyer then offers the diary entry she wrote that night.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 4, her diary entry, as an exhibit.']
    ],
    answer: 'hearsay',
    why: 'Her own diary is an out-of-court statement. Recorded recollection needs a faded memory, and even then the proponent may only read it, not file it as an exhibit.',
    cite: 'FRE 801(c), 803(5)',
    traps: {
      foundation: 'She can identify her own diary. The barrier is that it is hearsay.',
      none: 'A witness\'s own earlier writing is not automatically admissible.'
    }
  },
  {
    id: 'h58', diff: 2,
    setting: 'Gant v. Holloway, a slip case. A patient\'s medical record notes what he told the doctor. Gant\'s lawyer is questioning the doctor about one remark.',
    lines: [
      ['Q', 'What did he say about who was at fault?'],
      ['A', 'He said the shop owner was careless and never mops.']
    ],
    answer: 'hearsay',
    why: 'The medical exception covers symptoms and causes needed for treatment, not statements assigning fault.',
    cite: 'FRE 801(c), 803(4)',
    traps: {
      none: 'How he fell may matter for treatment. Who was careless does not.'
    }
  },
  {
    id: 'h59', diff: 2,
    setting: 'State v. Hurd, a homicide trial. The prosecutor is questioning the victim\'s friend. The victim said this a week after the event it describes.',
    lines: [
      ['Q', 'What did the victim tell you about last Friday?'],
      ['A', 'She said, \'I was so scared because Hurd had followed me home.\'']
    ],
    answer: 'hearsay',
    why: 'A state-of-mind statement cannot be used to prove a past fact the speaker remembers. This describes what happened a week earlier.',
    cite: 'FRE 801(c), 803(3)',
    traps: {
      none: 'The exception covers present feelings, not memories offered to prove past events.'
    }
  },
  {
    id: 'h60', diff: 2,
    setting: 'Ives v. Carmody, a collision case. A police report records what a passing driver told the officer at the station the next day. The officer did not see the crash, and the driver is not testifying.',
    lines: [
      ['Q', 'Officer, read the jury what the passing driver told you for your report.'],
      ['A', '\'The red car never signaled.\'']
    ],
    answer: 'hearsay',
    why: 'Putting a bystander\'s remark into an official report does not remove the inner layer of hearsay. The driver had no duty to report.',
    cite: 'FRE 802, 805',
    traps: {
      none: 'The report may be a record, but the bystander\'s statement inside it needs its own exception.'
    }
  },
  {
    id: 'h61', diff: 2,
    setting: 'Juarez v. Stanton, a dispute over a damaged boat. Three weeks after the damage, a witness told a neighbor what he saw, unsworn. He now testifies he does not remember. Juarez offers the neighbor to prove the damage happened that way.',
    lines: [
      ['Q', 'What did he tell you he saw?'],
      ['A', 'He said Stanton rammed the boat on purpose.']
    ],
    answer: 'hearsay',
    why: 'An unsworn prior statement may impeach a witness but cannot be used to prove the fact asserted.',
    cite: 'FRE 801(c), 801(d)(1)',
    traps: {
      none: 'Only prior inconsistent statements made under oath at a proceeding are substantive evidence.'
    }
  },
  {
    id: 'h62', diff: 2,
    setting: 'Kidd v. Rowe, a contract case. No one has attacked Kidd\'s witness. On direct, Kidd\'s lawyer asks him to repeat his own earlier account.',
    lines: [
      ['Q', 'What did you write to your brother about this deal at the time?'],
      ['A', 'I wrote that Rowe promised to deliver by May.']
    ],
    answer: 'hearsay',
    why: 'A prior consistent statement is not admissible just to bolster a witness who has not been attacked.',
    cite: 'FRE 801(c), 801(d)(1)(B)',
    traps: {
      none: 'The consistent statement rule applies only after the other side challenges the witness\'s account or motive.'
    }
  },
  {
    id: 'h63', diff: 2,
    setting: 'Lusk v. Atlas Delivery, an injury suit. A former Atlas driver, fired two months earlier, told Lusk\'s friend about the company. Lusk\'s lawyer is questioning the friend.',
    lines: [
      ['Q', 'What did the former driver tell you?'],
      ['A', 'He said Atlas knew the van\'s brakes were bad.']
    ],
    answer: 'hearsay', alt: 'personal',
    why: 'A former employee no longer speaks for the company. The statement was not made during the employment.',
    cite: 'FRE 801(d)(2)(D)',
    traps: {
      none: 'The employee rule requires that the statement be made while the relationship existed.'
    }
  },
  {
    id: 'h64', diff: 2,
    setting: 'State v. Mabry, a theft trial. The defense offers an affidavit from Mabry\'s neighbor saying Mabry was home all night. The neighbor is at work and not testifying.',
    lines: [
      ['C', 'The defense offers Exhibit A, the neighbor\'s sworn affidavit.']
    ],
    answer: 'hearsay',
    why: 'A sworn affidavit is still an out-of-court statement. An oath alone does not create an exception.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'h65', diff: 2,
    setting: 'Nash v. Tillman, a boundary suit. Nash offers a letter he wrote to himself last year describing where the old fence stood.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 5, Nash\'s own letter.']
    ],
    answer: 'hearsay',
    why: 'A party cannot bring in his own out-of-court account for its truth. The party-statement rule runs only against the speaker.',
    cite: 'FRE 801(c), 801(d)(2)',
    traps: {
      none: 'A party\'s statement is non-hearsay only when the opponent offers it.'
    }
  },
  {
    id: 'h66', diff: 2,
    setting: 'Oliva v. Sterling Hotel, a theft claim. A man who confessed to a friend that he took the luggage is sitting in the courthouse hallway and can be called.',
    lines: [
      ['Q', 'What did your friend tell you about the suitcase?'],
      ['A', 'He said he was the one who took it.']
    ],
    answer: 'hearsay',
    why: 'The statement-against-interest exception requires the speaker to be unavailable. He is available and should be called.',
    cite: 'FRE 804(b)(3)',
    traps: {
      none: 'The confession is against his interest, but the exception applies only when he is unavailable.'
    }
  },
  {
    id: 'h67', diff: 2,
    setting: 'Penn v. Quarry Co., a property damage case. A geology textbook was established as reliable through Penn\'s expert. Penn\'s lawyer now wants the jury to take the pages into deliberations.',
    lines: [
      ['C', 'Plaintiff offers Exhibit 8, the textbook chapter, as an exhibit.']
    ],
    answer: 'hearsay',
    why: 'A learned treatise may be read into evidence, but it may not be received as an exhibit.',
    cite: 'FRE 803(18)',
    traps: {
      foundation: 'The book\'s reliability was established. The limit is on admitting it as an exhibit.',
      none: 'The exception allows reading passages aloud, not handing the book to the jury.'
    }
  },
  {
    id: 'h68', diff: 2,
    setting: 'State v. Rudd, a robbery trial. Ten hours after the robbery, a calm witness who is not testifying described it to her coworker.',
    lines: [
      ['Q', 'What did your coworker say about the robbery the next morning?'],
      ['A', 'She said the man had a snake tattoo on his neck.']
    ],
    answer: 'hearsay',
    why: 'Too much time had passed for a present sense impression, and she was no longer under the stress of the event.',
    cite: 'FRE 801(c), 803(1)-(2)',
    traps: {
      none: 'Neither timing exception survives a calm account given the next morning.'
    }
  },
  {
    id: 'h69', diff: 2,
    setting: 'Salas v. Trent, a suit over an unpaid loan. A witness overheard Salas\'s wife say what Salas had lent. Salas\'s lawyer is questioning him.',
    lines: [
      ['Q', 'What did you hear Mrs. Salas say about the loan?'],
      ['A', 'She said her husband lent Trent five thousand dollars.']
    ],
    answer: 'hearsay',
    why: 'Salas is offering a non-party\'s statement to prove the loan was made. Mrs. Salas should testify.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'h70', diff: 2,
    setting: 'State v. Toomey, a burglary trial. A detective testifies about an anonymous tip. Why police went to the house is not disputed.',
    lines: [
      ['Q', 'Tell the jury exactly what the caller said Toomey did.'],
      ['A', 'The caller said Toomey broke the window and took the safe.']
    ],
    answer: 'hearsay', alt: 'prejudice',
    why: 'The reason police went there does not require the accusation\'s details. They matter only if true, which makes this hearsay.',
    cite: 'FRE 801(c), 802',
    traps: {
      none: 'An effect-on-listener purpose does not stretch to a detailed accusation when the officers\' reason is not in dispute.'
    }
  },
  {
    id: 'h71', diff: 2,
    setting: 'Ueda v. Mason Elevators, an injury claim. To prove the elevator had been working fine, the defense questions a building manager about what a tenant told him.',
    lines: [
      ['Q', 'What did the tenant tell you a week before the fall?'],
      ['A', 'That it had been running perfectly all month.']
    ],
    answer: 'hearsay',
    why: 'The tenant\'s remark is offered to prove the elevator\'s condition, and no exception applies to a memory passed along this way.',
    cite: 'FRE 801(c), 802'
  },
  {
    id: 'h72', diff: 2,
    setting: 'Vail v. Corbin, a civil assault suit. Corbin says he was defending himself. His lawyer calls a friend.',
    lines: [
      ['Q', 'In your opinion, is Mr. Corbin a peaceful man?']
    ],
    answer: 'character',
    why: 'The exception that lets an accused offer a good trait applies only in criminal cases. This is a civil suit.',
    cite: 'FRE 404(a)',
    traps: {
      none: 'A criminal defendant could do this. A civil defendant cannot.'
    }
  },
  {
    id: 'h73', diff: 2,
    setting: 'State v. Weller, an assault trial. The defense has not suggested the victim started anything or offered any character evidence. The prosecutor calls the victim\'s coach.',
    lines: [
      ['Q', 'What is the victim\'s reputation for peacefulness?']
    ],
    answer: 'character',
    why: 'The prosecution may bolster the victim\'s peaceful character only after the defense attacks it, or in a homicide case to rebut a first-aggressor claim.',
    cite: 'FRE 404(a)(2)',
    traps: {
      none: 'The door has not been opened.'
    }
  },
  {
    id: 'h74', diff: 2,
    setting: 'State v. Xavier, a theft trial. The defense\'s character witness is on direct.',
    lines: [
      ['Q', 'Give us an example of a time Mr. Xavier refused to take something that wasn\'t his.']
    ],
    answer: 'character',
    why: 'Even when the defense may show a good trait, direct examination is limited to reputation and opinion, not specific incidents.',
    cite: 'FRE 405(a)',
    traps: {
      none: 'Specific instances are for cross-examination, not for the defense\'s direct.'
    }
  },
  {
    id: 'h75', diff: 2,
    setting: 'State v. Yarrow, a fraud trial. A defense witness denied on cross that he had ever cheated on an exam. The prosecutor now calls the witness\'s old professor.',
    lines: [
      ['Q', 'Did you catch that witness cheating on an exam?']
    ],
    answer: 'character', alt: 'relevance',
    why: 'A specific instance bearing on truthfulness can be asked about on cross, but cannot be proved with another witness.',
    cite: 'FRE 608(b)',
    traps: {
      none: 'The examiner is stuck with the answer; extrinsic proof is not allowed.'
    }
  },
  {
    id: 'h76', diff: 2,
    setting: 'State v. Zapata, a car-theft trial. Zapata testifies. He was arrested, but never convicted, for burglary last year. The prosecutor is cross-examining.',
    lines: [
      ['Q', 'You were arrested for burglary last year, weren\'t you?']
    ],
    answer: 'character', alt: 'prejudice',
    why: 'An arrest is not a conviction and does not show dishonesty. It only suggests he is a criminal type.',
    cite: 'FRE 404(b)(1), 608(b), 609',
    traps: {
      none: 'Impeachment by crime requires a conviction.'
    }
  },
  {
    id: 'h77', diff: 2,
    setting: 'Ashe v. Borden, a crash case. To show Borden was drunk that night, Ashe calls someone who saw him drunk at a party two years ago.',
    lines: [
      ['Q', 'How drunk was Mr. Borden at that party two years ago?']
    ],
    answer: 'character', alt: 'relevance',
    why: 'One old episode is offered to show Borden drinks and drives. That is not a habit, only a propensity argument.',
    cite: 'FRE 404(b)(1), 406',
    traps: {
      none: 'A single incident is not a habit.'
    }
  },
  {
    id: 'h78', diff: 2,
    setting: 'Cobb v. Deering, an employment dispute. Deering\'s lawyer wants to show Cobb is a generally dishonest person who likely faked a time sheet. Cobb has not testified.',
    lines: [
      ['Q', 'In your view, is Cobb the kind of person who cheats people?']
    ],
    answer: 'character',
    why: 'Cobb\'s general character cannot be used to prove he falsified this time sheet. He has not testified, so truthfulness as a witness is not in play.',
    cite: 'FRE 404(a), 608(a)',
    traps: {
      none: 'Credibility attacks are for witnesses. Cobb has not taken the stand.'
    }
  },
  {
    id: 'h79', diff: 2,
    setting: 'State v. Egan, a shoplifting trial. Egan has not disputed intent or identity, only that the event happened. No other permitted purpose is offered. The prosecutor calls a former roommate.',
    lines: [
      ['Q', 'What did Egan once tell you about shoplifting as a teenager?']
    ],
    answer: 'character', alt: 'relevance',
    why: 'A youthful boast is offered only to show Egan is a shoplifter. It proves no permitted point.',
    cite: 'FRE 404(b)',
    traps: {
      hearsay: 'His own boast offered against him is not hearsay. The problem is what it is used to prove.'
    }
  },
  {
    id: 'h80', diff: 2,
    setting: 'State v. Faro, a homicide trial. Faro claims the victim was the first aggressor. The defense calls a witness on direct.',
    lines: [
      ['Q', 'Tell us about the night the victim broke a chair over someone in 2019. Faro knew nothing about it at the time.']
    ],
    answer: 'character', alt: 'relevance',
    why: 'A victim\'s violent trait may be shown by reputation or opinion, not by a specific incident the defendant did not know about.',
    cite: 'FRE 404(a)(2)(B), 405(a)',
    traps: {
      none: 'The defense may raise the trait, but not with this form of proof.'
    }
  },
  {
    id: 'h81', diff: 2,
    setting: 'State v. Gaines, a felon-in-possession trial. Gaines has offered to stipulate that he has a qualifying felony conviction. The State insists on the full details.',
    lines: [
      ['C', 'The State offers the file showing Gaines\'s earlier conviction was for a violent armed robbery.']
    ],
    answer: 'prejudice', alt: 'character',
    why: 'A stipulation proves the needed element. The violent details add little and invite a verdict based on the old crime.',
    cite: 'FRE 403'
  },
  {
    id: 'h82', diff: 2,
    setting: 'Hagen v. Ryde Motors, a crash suit. Ryde offers a computer animation showing the crash at speeds its lawyer chose, which no witness or data supports.',
    lines: [
      ['C', 'Defendant offers Exhibit 12, the animation.']
    ],
    answer: 'prejudice', alt: 'foundation',
    why: 'A vivid video built on unsupported assumptions would likely mislead the jury far more than it helps.',
    cite: 'FRE 403',
    traps: {
      none: 'Demonstrations are allowed when they fairly reflect the evidence. This one does not.'
    }
  },
  {
    id: 'h83', diff: 2,
    setting: 'State v. Iverson, a tax-fraud trial. The prosecutor is cross-examining Iverson, who belongs to a widely disliked club that has nothing to do with taxes.',
    lines: [
      ['Q', 'You\'re a member of that club everyone\'s been protesting, aren\'t you?']
    ],
    answer: 'prejudice', alt: 'relevance',
    why: 'Membership proves nothing about the tax returns and invites jurors to punish him for his associations.',
    cite: 'FRE 403'
  },
  {
    id: 'h84', diff: 2,
    setting: 'Jung v. Paxton, a simple breach of lease case. Jung offers to call fourteen neighbors who will each say the same thing about the same broken window.',
    lines: [
      ['C', 'Plaintiff calls a fourteenth neighbor to describe the same window.']
    ],
    answer: 'prejudice', alt: 'asked',
    why: 'Relevant evidence may be excluded when it is needlessly cumulative and wastes time. This is raised under the same balancing rule.',
    cite: 'FRE 403'
  },
  {
    id: 'h85', diff: 2,
    setting: 'Kirby v. Lodestar Trucking, a crash case. Kirby offers to retry, inside this trial, a separate and disputed accident involving another Lodestar driver and different equipment.',
    lines: [
      ['C', 'Plaintiff offers witnesses and records about the other accident.']
    ],
    answer: 'prejudice', alt: 'relevance',
    why: 'A trial within a trial over a different event would confuse the issues and consume time for little value.',
    cite: 'FRE 403'
  },
  {
    id: 'h86', diff: 2,
    setting: 'State v. Lomas, a burglary trial. To show Lomas owned a flashlight, the State offers a photo of him holding it while wearing a horror mask and fake blood.',
    lines: [
      ['C', 'The State offers Exhibit 7, the costume photograph.']
    ],
    answer: 'prejudice', alt: 'relevance',
    why: 'The flashlight could be shown without the frightening image, whose shock far outweighs its small value.',
    cite: 'FRE 403'
  },
  {
    id: 'h87', diff: 2,
    setting: 'State v. Moody, a drug trial. The seizing officer says he left the unmarked bag in an open hallway overnight. No one can say which of several similar bags went to the lab.',
    lines: [
      ['C', 'The State offers Exhibit 4 and the lab result tied to it.']
    ],
    answer: 'foundation',
    why: 'With similar bags mixed and no way to trace this one, the State has not shown it is the item seized.',
    cite: 'FRE 901(a)',
    traps: {
      hearsay: 'The first gap is identity: nothing shows which bag was tested.'
    }
  },
  {
    id: 'h88', diff: 2,
    setting: 'Nix v. Orton, a harassment suit. A witness heard an unfamiliar voice on one call. He has never heard Orton speak before or since, and the call was made to him from an unknown number.',
    lines: [
      ['Q', 'Who was the caller?'],
      ['A', 'It was Orton.']
    ],
    answer: 'foundation', alt: 'personal',
    why: 'Voice identification needs some basis for familiarity, and none exists.',
    cite: 'FRE 901(b)(5)'
  },
  {
    id: 'h89', diff: 2,
    setting: 'Ocampo v. Vertex Labs, a records dispute. A temp who started yesterday and knows nothing about how the company keeps records offers to sponsor a two-year-old file.',
    lines: [
      ['C', 'Defendant offers Exhibit 9 through this witness as a business record.']
    ],
    answer: 'foundation', alt: 'hearsay',
    why: 'A business-record sponsor must be a custodian or other qualified witness who knows how such records are made and kept.',
    cite: 'FRE 803(6)(D), 901(a)'
  },
  {
    id: 'h90', diff: 2,
    setting: 'State v. Pardo, a threats trial. The State offers a screenshot of a text. The witness cannot say what number it came from, and nothing in its content points to Pardo.',
    lines: [
      ['C', 'The State offers Exhibit 3 as a message from Pardo.']
    ],
    answer: 'foundation',
    why: 'The State must show enough for a jury to find that Pardo sent it.',
    cite: 'FRE 901(a)',
    traps: {
      hearsay: 'If Pardo sent it, it is his own statement. That has not been shown.'
    }
  },
  {
    id: 'h91', diff: 2,
    setting: 'Quill v. Ramsey, a property case. A witness says a photo shows Ramsey\'s shed, but admits he has never been to the property and does not know what it looked like.',
    lines: [
      ['Q', 'Is this a fair and accurate picture of the shed that day?'],
      ['A', 'I assume so.']
    ],
    answer: 'foundation', alt: 'personal',
    why: 'A sponsor must actually know what the scene looked like.',
    cite: 'FRE 901(b)(1)'
  },
  {
    id: 'h92', diff: 2,
    setting: 'State v. Sato, a stalking trial. A forensic psychiatrist is qualified as an expert for the prosecution.',
    lines: [
      ['Q', 'Did Mr. Sato have the intent to frighten her when he waited outside her door?'],
      ['A', 'Yes, he intended to frighten her.']
    ],
    answer: 'opinion',
    why: 'In a criminal case, an expert may not state whether the defendant had the mental state that is an element of the crime.',
    cite: 'FRE 704(b)',
    traps: {
      none: 'Experts may address many ultimate issues, but not a criminal defendant\'s mental state.'
    }
  },
  {
    id: 'h93', diff: 2,
    setting: 'Tovey v. Ulster, a crash case. A lay witness who saw the collision is on the stand.',
    lines: [
      ['Q', 'Was Mr. Ulster legally negligent?'],
      ['A', 'Yes, he was negligent.']
    ],
    answer: 'opinion',
    why: 'A lay witness may describe the driving, but a bare legal conclusion does not help the jury.',
    cite: 'FRE 701(b)',
    traps: {
      personal: 'She saw the crash. The problem is that she is applying a legal standard.'
    }
  },
  {
    id: 'h94', diff: 2,
    setting: 'State v. Vann, a theft trial. A police officer with no special qualification is asked about another witness\'s testimony.',
    lines: [
      ['Q', 'In your opinion, was that witness telling the truth on the stand today?']
    ],
    answer: 'opinion',
    why: 'Judging whether another witness testified truthfully is the jury\'s job, and the officer\'s view does not help them.',
    cite: 'FRE 608(a), 701(b)',
    traps: {
      character: 'The question is not about a trait of truthfulness but about whether this testimony was true.'
    }
  },
  {
    id: 'h95', diff: 2,
    setting: 'Wynn v. Xylo Chemical, a health claim. A toxicologist has not yet described any training or been offered as an expert.',
    lines: [
      ['Q', 'Did the fumes cause his nerve damage?'],
      ['A', 'Without question.']
    ],
    answer: 'opinion', alt: 'foundation',
    why: 'A medical causation opinion requires that the witness first be qualified as an expert.',
    cite: 'FRE 702'
  },
  {
    id: 'h96', diff: 2,
    setting: 'State v. Yule, an assault trial. The prosecutor called the witness, who is nervous but cooperative and has not been declared hostile. The prosecutor begins redirect.',
    lines: [
      ['Q', 'The reason you didn\'t call police that night is that Yule threatened you, isn\'t it?']
    ],
    answer: 'leading',
    why: 'Nervousness alone does not allow leading on a disputed fact during the calling party\'s redirect.',
    cite: 'FRE 611(c)',
    traps: {
      none: 'The witness is cooperative and has not been found hostile.',
      prejudice: 'It may be damaging, but the form of the question is the clear defect.'
    }
  },
  {
    id: 'h97', diff: 2,
    setting: 'Zamora v. Aldine Stores, an injury suit. Aldine\'s lawyer is examining Aldine\'s own manager after Zamora\'s lawyer called him and questioned him first.',
    lines: [
      ['Q', 'And you had inspected that aisle just five minutes earlier, hadn\'t you?']
    ],
    answer: 'leading',
    why: 'When a party questions its own friendly witness, leading is not appropriate, even if the other side called him first.',
    cite: 'FRE 611(c)',
    traps: {
      none: 'The label cross-examination does not help here. The witness is identified with the lawyer\'s own side.'
    }
  },
  {
    id: 'h98', diff: 2,
    setting: 'State v. Brill, a theft trial. The defense is cross-examining the victim and says an old parking ticket shows he breaks rules.',
    lines: [
      ['Q', 'You got a parking ticket in 2017, didn\'t you?']
    ],
    answer: 'relevance', alt: 'character',
    why: 'An old parking ticket says nothing about the theft or about truthfulness.',
    cite: 'FRE 401-402'
  },
  {
    id: 'h99', diff: 2,
    setting: 'State v. Coe, a robbery trial. The defense is cross-examining the victim.',
    lines: [
      ['Q', 'You never saw a weapon and you told your friend you might be mistaken, correct?']
    ],
    answer: 'compound',
    why: 'Two different matters, what she saw and what she later said, are joined. A single answer cannot cover both.',
    cite: 'FRE 611(a)',
    traps: {
      hearsay: 'Asking about her own earlier remark for impeachment is proper. Joining it with another point is not.',
      leading: 'Leading is allowed on cross.'
    }
  },
  {
    id: 'h100', diff: 2,
    setting: 'State v. Dorn, a theft trial. The prosecutor already asked on direct who had keys, and got a full answer. There was no cross-examination on keys. On redirect:',
    lines: [
      ['Q', 'So once again, who had keys to the office?']
    ],
    answer: 'asked',
    why: 'Redirect answers points raised on cross. Restating a settled answer to emphasize it is improper repetition.',
    cite: 'FRE 611(a)'
  }
];
