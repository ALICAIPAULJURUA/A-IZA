const prayerSections = [
  {
    id: "aiza",
    title: "A'IZA",
    content: [
      { role: "All", text: "Ma nga enga ra, ma nga Mu ma ati vu, ma nga 'yo eri tia, Ata, ma eza di kpere 'bua, mi milia indi; sini ma 'bani ngazu ma omvezu mvi mini ru dika ku." },
      { role: "Atalau", text: "Ama ka 'yo ra ama ovuni eyo onzi be ku, ama ici ama ma Ngului ceni, eyo adaruri ama alia yo: te ama ka eyo onzi ama E'da, eri ovu adaru azini kililiru eyo onzi Amani wuzu, ama ojizuEyo kililiru kurisi dria." },
      { role: "Omvita", text: "Opi mungu Amani ri eri yiki amboru be; eri eyo onzi wu tu, Amani mbule eri ma rua amverisi ti: dini ama inzini vini yehova Mungu amaniri ma o'duko ku, acizu azita erini 'bale ama milia 'diyi ma alia ku." }
    ]
  },
  {
    id: "ewu-edeza",
    title: "EWU EDEZANISI",
    content: [
      { role: "All", text: "Emi osi asi mini, te bongo suza emini I ku, Emi oja emi yehova mungu emini vu; adisiku eri asi ndriza Be yiki be tre, 'bani adra mbele ku, eri nga yiki ale berisi tre," },
      { role: "Omvita", text: "Omvi asi ini eyo onzi ejizu 'ba dria ku." },
      { role: "Atalau", text: "Edeta munguni leleri ovu orindi nyozaruri'I: mungu la, mi Ngani asi nyozaru otipi e'yo onzisiri 'ba toko ku." }
    ]
  },
  {
    id: "asi-omiza",
    title: "ASI OMIZA",
    content: [
      { role: "All", text: "'Ba mani lele 'diyi, E'yo sizani ama imba pari kakau ma alia,ama ma a'i azini e'da ezata amani kakau lokiri amani be ;" },
      { role: "All", text: "ama li inzo yi zizu Mungu okpoe'ini Ata amani buari ma milia ku;" },
      { role: "All", text: "Te ama ma e'da yi asi e'yere 'i ojapi e'yo Munguni erizurisi; ama ma a'i ani e'yo onzi amani wuzu asi ndriza erini amborutu yi ki berisi." },
      { role: "All", text: "Te ka tro ama ma e'da e'yo onzi amani etu zuMungu ma milia afu kokoru ti," }
    ]
  },
  {
    id: "kani-ku",
    title: "KANI KU 'DIYI",
    content: [
      { role: "All", text: "'ba mani lele 'diyi, ama oku ama 'doa mungu okpoe'ini pi" },
      { role: "All", text: "Ma milia 'ba ongulumuru 'bua diyi be dria, eri inzizu opiAmani yesu kristosi, diza fezu eri dri awa'difo be; eyo onziAmani e'dazu eri tia; ama ma ngulupi ma e'yosi," }
    ]
  },
  {
    id: "e'yo-e'daza",
    title: "E'YO E'DAZA 'BA DRIANI",
    content: [
      { role: "All", text: "Ata amani okpo e'i ni yiki be turi: ama avi ra, ama ku Geri mini kabilo avipi 'diyile." },
      { role: "All", text: "Ama aci tu leti ama Asi ni leleria, e'yo ama ngulupi ma asia ri ma vuti bizu i." },
      { role: "All", text: "Ama eza azita mini alaru 'diyi. Ama 'yeni e'yo mini lele ama Ma 'ye ra 'diyi ku; te e'yo mini lele ama ma 'ye ku 'diyi ama 'ye yi ra; onyi ama alia yo." },
      { role: "All", text: "Te opi Amani, mi fe asi ndriza ama driAmani ovule ezata berisi." }
    ]
  },
  {
    id: "dialogue1",
    title: "ATALAU - OMVITA DIALOGUE 1",
    content: [
      { role: "Atalau", text: "opi, mi zi tile Amani;" },
      { role: "Omvita", text: "te ti amaniri nga ru mini inzi ani." },
      { role: "Atalau", text: "mungu, mi pa ama mbeleru;" },
      { role: "Omvita", text: "opi, mi emu ama aza ko mbele." },
      { role: "Atalau", text: "diza ma ovu ata vu, azini mvi vu: orindi alatararu vu indi" },
      { role: "Omvita", text: "ekile erini ovule ndra okorile, eri ma ovu curu'do Indi, azini ma ovu nga 'dani 'dani: asikokoru. amena." }
    ]
  },
  {
    id: "aiza-creed",
    title: "A'IZA CREED",
    content: [
      { role: "All", text: "A'iza 'ba ti opele 'diyiniri" },
      { role: "All", text: "Ma a'I mungu ata okpoe'ini, 'bu pi 'bapi nyaku beri'i:" },
      { role: "All", text: "Ma a'I yesu kristoni indi, mvi erini tile alu, opi Amani," },
      { role: "All", text: "Orindi alatararuni tile, amurua mariamuni osileri'I;" }
    ]
  },
  {
    id: "lord-prayer",
    title: "LORD'S PRAYER",
    content: [
      { role: "Atalau", text: "Opi ma ovu emi be;" },
      { role: "Omvita", text: "Te asi mini be indi." },
      { role: "Atalau", text: "Ama zi Mungu tia." },
      { role: "Atalau", text: "Opi, mi ovu yikisi ama vu" },
      { role: "Omvita", text: "Kristo, mi ovu yikisi ama vu." },
      { role: "Atalau", text: "Opi, mi ovu yikisi ama vu" }
    ]
  },
  {
    id: "prayer-continuation",
    title: "PRAYER CONTINUATION",
    content: [
      { role: "All", text: "Ata amani ovupi 'buari Ru mini ma ovu inzizaru; suru mini ma emu;e'yo mini leleri ma 'ye ekile 'buarile." },
      { role: "All", text: "Mi fe etu 'dosi nyaka andruni ama dri." },
      { role: "All", text: "Mi ku mari amani, amani'ba afa amani nyapi 'diyi ma mari kulerile mi ji ama obeta alia ku; mi pa ama 'ba onzi dri." },
      { role: "All", text: "Amena." }
    ]
  },
  {
    id: "ziza-o'du",
    title: "ZIZA O'DU NI PELERI",
    content: [
      { role: "All", text: "ZIZA O'DU NI PELERI" },
      { role: "All", text: "SABATO EWU EDEZANI MA ALIA towiri" },
      { role: "All", text: "Ama matu 'ba mi vu,mungu okpoe'ini mi lu 'ba mini vu yiki minisi; mi ce yi dri onyi mini amborurisi, yi rua ma ta mbazu orindi yini be 'dani 'dani; yesu kristo opi amanisirisi." },
      { role: "All", text: "Amena." }
    ]
  },
  {
    id: "intercessions",
    title: "INTERCESSIONS PRAYER",
    content: [
      { role: "All", text: "MUNGU ZIZA E'YO NDU NDU SI RI (INTERCESSIONS PRAYER)" },
      { role: "All", text: "AZIZA KANISANI / CHURCH NOTICES" },
      { role: "All", text: "MUNGU Okpoe ini, mi fe te 'yeta anzutiri ama dri ti ecizu tualu e'yo zizu mi tia etu 'dosi; mi azi ndra ama dri kini 'ba iri kani 'ba na ka nga yi oku tualu ru minisirisi, mi nga e'yo yini zile 'diyi fe ra:" }
    ]
  },
  {
    id: "asi-ndriza",
    title: "ASI NDRIZA",
    content: [
      { role: "All", text: "ASI NDRIZA" },
      { role: "All", text: "Asi Ndriza Opi amani Yesu Kristoniri pi, Ale Munguniri pie, Ti Ecita Orindi alatararuniri pie, ma ovu ama be dria 'dani 'dani" },
      { role: "All", text: "Amena." }
    ]
  },
  {
    id: "ongo",
    title: "ONGO",
    content: [
      { role: "All", text: "ONGO" },
      { role: "All", text: "Asi ndriza mini ma vu, Ma e'yoni ega ti; Mi fe asi ndriza nderi, Ma ombe ma mi vu ci." },
      { role: "All", text: "Chorus" },
      { role: "All", text: "Mi fe ma ma aci mi be, Ma ma ku mi ku beni; Mi ce ma dri mi okposi, Acizu kililiru...." }
    ]
  }
];