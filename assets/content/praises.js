// Praises shown on praise.html, grouped and filtered by need (needs live in needs.js).
// After editing, rebuild the pages: node scripts/build-library.mjs
// Same item format as prayers.js. A verse block is one stanza: { type: 'verse', lines: [] }.
// The menu features three praises; that list is praiseLinks in assets/js/shared-shell.js.

const verse = (...lines) => ({ type: 'verse', lines });

export const praises = [
  {
    id: 'glory-of-jesus-christ',
    title: 'The Glory of Jesus Christ',
    needs: ['closer'],
    blocks: [
      verse(
        'Heavenly Father, blessed and exalted be Your holy name forever. You are the source of all life, all goodness, all wisdom, and all power. There is none greater than You, and nothing compares to Your glory.',
      ),
      verse('I thank You for Jesus Christ, Your only begotten Son, through whom You have revealed Your love and everlasting grace.'),
      verse('Lord Jesus, I adore You. You are the King of kings, the Lord of lords, the resurrection and the life. You have conquered death, overcome the world, and triumphed over the powers of darkness.'),
      verse(
        'Through Your blood, I have been redeemed.',
        'Through Your sacrifice, I have been reconciled to the Father.',
        'Through Your righteousness, I have been made righteous.',
        'Through Your resurrection, I have received new life.',
      ),
      verse('How wonderful is Your name! How magnificent is Your love! How immeasurable is Your grace!'),
      verse('I rejoice that You abide in me and that I abide in You. I rejoice that Your Spirit dwells within me and that nothing can separate me from Your love.'),
      verse('Father, may my heart overflow with adoration for Your Son. May my mind be filled with His words, my heart with His love, and my being with the fullness of Your Spirit.'),
      verse('All glory, honor, dominion, and praise belong to You forever.'),
      verse('In the glorious name of Jesus Christ, amen.'),
    ],
  },
  {
    id: 'thanksgiving-for-the-finished-work',
    title: 'Thanksgiving for the Finished Work',
    needs: ['faith', 'condemned'],
    blocks: [
      verse('Father of glory, I praise You for the abundance of Your grace and the immeasurable greatness of Your love.'),
      verse('Before I could earn Your goodness, You freely bestowed it upon me. Before I could establish my own righteousness, You gave me righteousness through Jesus Christ.'),
      verse('Blessed be my Lord Jesus, who bore my sins, carried my infirmities, and gave Himself for me.'),
      verse(
        'I rejoice in the covenant established through His blood.',
        'I rejoice in the freedom purchased through His sacrifice.',
        'I rejoice in the eternal life secured through His resurrection.',
      ),
      verse('Jesus, You are my righteousness, my wisdom, my sanctification, and my redemption. You are my peace, my strength, my hope, and my life.'),
      verse('Your promises are precious to me. Your words are spirit and life. Your faithfulness endures forever, and Your grace is always sufficient.'),
      verse('I praise You because greater is He who is in me than he who is in the world. I praise You because You have not given me a spirit of fear, but of power, love, and sound judgment.'),
      verse('Holy Father, I delight in Your presence. I rejoice in Your goodness. May thanksgiving continually rise from my heart, and may Your Spirit work mightily within me.'),
      verse('Not by my own might, nor by my own power, but by Your Spirit.'),
      verse('Blessed be the Father, and blessed be Jesus Christ forevermore. Amen.'),
    ],
  },
  {
    id: 'majesty-and-fullness-of-god',
    title: 'The Majesty and Fullness of God',
    needs: ['closer', 'faith'],
    blocks: [
      verse('Glory to You, everlasting Father, the Almighty, the Creator of heaven and earth. All creation declares Your majesty, and all things are sustained by Your power.'),
      verse('You are holy beyond comparison, wise beyond comprehension, and glorious beyond description.'),
      verse('I exalt Jesus Christ, the living Word, the image of the invisible God, and the radiance of Your glory.'),
      verse('Worthy is the Lamb who was slain!'),
      verse('Worthy is He to receive power, riches, wisdom, strength, honor, glory, and blessing!'),
      verse('Lord Jesus, every knee shall bow before You, and every tongue shall confess that You are Lord, to the glory of God the Father.'),
      verse('Your authority is supreme. Your kingdom is everlasting. Your victory is complete.'),
      verse('I delight in Your teachings and treasure Your promises. Let Your words dwell richly within me. Let my thoughts, desires, intentions, and actions increasingly reflect Your heart.'),
      verse('Father, I rejoice in the presence of Your Holy Spirit. I rejoice that my body is His temple and that Your life dwells within me.'),
      verse('May I be filled with all the fullness of God, strengthened through Your Spirit in my inner being, and established in the love of Christ.'),
      verse('Unto You, who are able to do exceedingly abundantly above all that I ask or think, according to the power that works within me, be glory forever and ever.'),
      verse('I worship You. I adore You. I exalt You. Blessed be Your holy name forever. Amen.'),
    ],
  },
];
