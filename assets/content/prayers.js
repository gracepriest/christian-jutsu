// Prayers shown on prayers.html, grouped and filtered by need (needs live in needs.js).
// After editing, rebuild the pages: node scripts/build-library.mjs
// Same item format as exercises.js, plus block types list {items:[]} and guide {href,label}.

export const prayers = [
  {
    id: 'heavenly-places',
    title: 'Prayer to Banish Negative Influences in the Heavenly Places',
    needs: ['attack', 'healing'],
    blocks: [
      { type: 'paragraph', text: 'This prayer uses our delegated authority in Christ to command any enemy operating from the heavenly realms to cease every operation of negativity against us: against our minds, our bodies, and our livelihoods.' },
      { type: 'paragraph', text: 'Scripture gives many examples of a spirit working against a person to cause delays, sickness, and setbacks:' },
      { type: 'list', items: [
        "**Daniel 10:12-13** - The prince of the kingdom of Persia withstood the answer to Daniel's prayer for twenty-one days.",
        "**Job 2:7** - Satan struck Job's health, afflicting him with painful sores.",
        '**Zechariah 3:1-2** - Satan stood at the right hand of Joshua the high priest to resist him. On earth, people were working to stop the rebuilding of the temple, but God showed Zechariah in a vision that a demonic force stood behind that opposition.',
      ] },
      { type: 'paragraph', text: 'This prayer is aimed specifically at spiritual forces in the heavenly places that may be trying to hinder your progress, your health, or your finances; to block your path; or to block what God is doing in your life.' },
      { type: 'anchor', label: 'Key Scriptures', text: 'Daniel 10:12-13, Job 2:7, Zechariah 3:1-2, Ephesians 6:12, Luke 10:19' },
      { type: 'guide', href: 'heavenly-places-prayer.html', label: 'View Complete Step-by-Step Guide →' },
    ],
  },
  {
    id: 'banishing-and-clearing',
    title: 'Prayer of Banishing and Clearing',
    needs: ['home', 'attack'],
    blocks: [
      { type: 'paragraph', text: "This prayer helps us seek peace, protection, and renewed attention to Christ. The guide begins with the Crucified Cross, then calls on God's names (YHWH, El Shaddai, El Elyon, and Yahweh) with a short petition in Jesus' name after each." },
      { type: 'paragraph', text: 'According to Article 22, the source, object, authority, intention, and posture of a practice matter. Use this guide to attend to Christ, reject fear and condemnation, and pray in faith.' },
      { type: 'anchor', label: 'Key Scriptures', text: 'Psalm 91:11-12, Hebrews 1:14, Matthew 18:10, Exodus 3:14, Genesis 17:1, Psalm 7:17' },
      { type: 'guide', href: 'banishing-and-clearing.html', label: 'View Complete Step-by-Step Guide →' },
    ],
  },
  {
    id: 'exorcism',
    title: 'Exorcism Prayer',
    needs: ['deliverance', 'attack'],
    blocks: [
      { type: 'paragraph', text: 'This is a prayer rooted in Christ and divine authority, meant to exorcise evil spirits and deliver a person from evil.' },
      { type: 'paragraph', text: "The goal of this prayer is to exercise the authority Christ has given us over any evil spirit that is currently in a person or attached to them. We believe spirits can dwell in a person's body or attach themselves to a person. This prayer is specifically for driving out a demonic force from within a person, or breaking its hold where it is attached. Scripture records a man possessed by a legion of demons, whom Jesus set completely free (Mark 5:1-20)." },
      { type: 'paragraph', text: 'Our framework teaches that demons can never attach to or indwell the regenerated spirit of a believer, but they may influence the mind, the body, or the subconscious ([Article 13](index.html#/beliefs?article=13)). Believers hold delegated authority from Christ to speak directly to these spirits and command them to leave in the name of Jesus ([Article 21](index.html#/beliefs?article=21)). Spirits differ in rank and resistance, so some may require greater preparation through prayer and fasting before they leave (Mark 9:28-29).' },
      { type: 'paragraph', text: 'The framework recognizes spiritual warfare while affirming that not all suffering is demonic or caused by personal failure. Prayer belongs alongside compassionate community support and appropriate medical care. The guide helps believers pray without using symptoms as a diagnosis of spiritual attack.' },
      { type: 'anchor', label: 'Key Scriptures', text: 'Mark 5:1-20, Mark 9:28-29, Mark 16:17, Luke 10:19, Acts 16:18, James 4:7, Exodus 3:14, Isaiah 43:11-13' },
      { type: 'guide', href: 'exorcism-prayer.html', label: 'View Complete Prayer Guide →' },
    ],
  },
  {
    id: 'victorious-cross',
    title: 'Prayer of the Victorious Cross',
    needs: ['deliverance', 'attack'],
    blocks: [
      { type: 'paragraph', text: "This prayer is for the moment a spirit is manifesting in a person: reacting to prayer, or to the name of Jesus, as spirits did before Jesus (Mark 1:23-26). It begins with who God is and what the cross accomplished, then speaks directly to the spirit in the name of Jesus." },
      { type: 'paragraph', text: "It rests on what Christ has already won, not on volume, force, or technique. If anyone is at risk of harm, call emergency services; prayer never replaces urgent care." },
      { type: 'anchor', label: 'Key Scriptures', text: 'Mark 1:25, Luke 4:35-36, Colossians 2:15, Hebrews 2:14-15, 1 John 3:8' },
      { type: 'guide', href: 'victorious-cross-prayer.html', label: 'View Complete Prayer Guide →' },
    ],
  },
  {
    id: 'occult-ties',
    title: 'Prayer for Release from Occult Ties',
    needs: ['deliverance', 'condemned'],
    blocks: [
      { type: 'paragraph', text: "This prayer is for after a person has [renounced](renunciations.html) involvement in witchcraft, divination, spirit guides, sorcery, or other forbidden practices. Renunciation is the person turning back to God; this prayer then speaks to any spirit that gained access through those practices and declares that access withdrawn." },
      { type: 'paragraph', text: 'Forgiveness comes first: a person who has turned back to God stands under no condemnation in Christ (Romans 8:1).' },
      { type: 'anchor', label: 'Key Scriptures', text: 'Deuteronomy 18:10-12, Acts 19:18-19, Colossians 2:14-15, Romans 8:1, Galatians 5:1' },
      { type: 'guide', href: 'occult-ties-prayer.html', label: 'View Complete Prayer Guide →' },
    ],
  },
  {
    id: 'torment-and-fear',
    title: 'Prayer for Release from Torment and Fear',
    needs: ['anxious', 'deliverance'],
    blocks: [
      { type: 'paragraph', text: "This prayer is for fear, torment, or compulsion that persists after prayer and renunciation. It is gentler in tone: it begins with the comfort of God, speaks to any spirit of fear or torment, and asks for healing in every way it is needed." },
      { type: 'paragraph', text: 'Persistent fear and distress can have many causes, and not all suffering is demonic. Pray this alongside, never instead of, medical and counseling care.' },
      { type: 'anchor', label: 'Key Scriptures', text: '2 Timothy 1:7, Luke 8:35, Psalm 34:18, Philippians 4:6-7, Isaiah 26:3' },
      { type: 'guide', href: 'torment-and-fear-prayer.html', label: 'View Complete Prayer Guide →' },
    ],
  },
  {
    id: 'self-deliverance',
    title: 'Prayer of Self-Deliverance',
    needs: ['attack', 'deliverance'],
    blocks: [
      { type: 'paragraph', text: "This is a first-person prayer for a believer praying over themselves. It affirms that the regenerated spirit is secure in Christ and cannot be indwelt by demons ([Article 13](index.html#/beliefs?article=13)), then speaks to any evil spirit that has influenced the mind, body, or choices, and asks the Holy Spirit to fill what is cleared." },
      { type: 'paragraph', text: 'You are not praying to become safe: your spirit is already secure in Christ. This prayer aligns your mind and body with that truth.' },
      { type: 'anchor', label: 'Key Scriptures', text: 'James 4:7, Luke 10:19, Romans 8:1, Colossians 1:13, 1 Corinthians 6:19-20' },
      { type: 'guide', href: 'self-deliverance-prayer.html', label: 'View Complete Prayer Guide →' },
    ],
  },
  {
    id: 'crucified-cross',
    title: 'The Crucified Cross',
    needs: ['condemned', 'closer'],
    blocks: [
      { type: 'paragraph', text: "The Crucified Cross is a mental and physical meditation on Jesus' finished work. This collection uses it as a Christ-centered adaptation of a symbolic cross gesture. The movement is optional: its purpose is to turn attention to Christ's self-giving love and the grace already received in Him." },
      { type: 'paragraph', text: "In this practice, the believer visualizes Christ on the cross—battered, bruised, and suffering—as they form the cross upon their own body through simple gestures. This tangible reminder helps the Christian internalize the gravity of sin and the magnitude of God's sacrificial love." },
      { type: 'paragraph', text: 'This would be a good time to confess any shortcomings or sins and [make renunciations](renunciations.html) before continuing with the prayer.' },
      { type: 'prayer', lines: [
        'Jesus Christ is Lord.',
        'I belong to Jesus Christ.',
        'I have been brought near to God through Christ.',
        'I am joined to Christ, and the Holy Spirit dwells within me.',
        'There is now no condemnation for me in Christ Jesus.',
        "I have been delivered from the authority of darkness and brought into the kingdom of God's beloved Son.",
        'Jesus Christ is Lord over me—spirit, mind, body, and life.',
      ] },
      { type: 'anchor', label: 'Key Scriptures', text: '1 Corinthians 1:18, Galatians 6:14, Colossians 1:20, Isaiah 53:5, 1 Peter 2:24' },
    ],
  },
];
