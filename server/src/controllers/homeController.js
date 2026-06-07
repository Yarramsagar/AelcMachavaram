import HomeContent from '../models/HomeContent.js';

const defaultHomeContent = {
  welcomeTitle: {
    en: 'Welcome to AELC Machavaram Connect',
    te: 'ఏఈఎల్సీ మాచవరం కనెక్ట్‌కు స్వాగతం'
  },
  welcomeDescription: {
    en: 'Church updates, events, and Bible learning in one simple place.',
    te: 'చర్చి ప్రకటనలు, కార్యక్రమాలు, బైబిల్ అభ్యాసం ఒకే సులభమైన చోట.'
  },
  heroBanner: { en: 'AELC Machavaram', te: 'ఏఈఎల్సీ మాచవరం' },
  heroBannerImage: '',
  pastorMessage: { en: 'Stay rooted in faith, word, and grace.', te: 'విశ్వాసం, వాక్యం, కృపలో నిలిచి ఉండండి.' },
  vision: { en: 'To grow as a faithful and caring church community.', te: 'విశ్వాసపూర్వకమైన ప్రేమగల సంఘంగా ఎదగడం.' },
  mission: { en: 'To serve families through worship, teaching, and fellowship.', te: 'ఆరాధన, బోధన, సహవాసం ద్వారా కుటుంబాలకు సేవ చేయడం.' },
  address: { en: 'AELC Machavaram Church', te: 'ఏఈఎల్సీ మాచవరం చర్చి' },
  phone: '',
  email: '',
  socialLinks: { facebook: '', youtube: '', instagram: '' },
  footerContent: { en: 'AELC Machavaram Connect', te: 'ఏఈఎల్సీ మాచవరం కనెక్ట్' }
};

export async function getHomeContent(req, res) {
  let content = await HomeContent.findOne();
  if (!content) {
    content = await HomeContent.create(defaultHomeContent);
  }
  res.json(content);
}

export async function updateHomeContent(req, res) {
  const content = await HomeContent.findOneAndUpdate({}, req.body, {
    new: true,
    upsert: true,
    setDefaultsOnInsert: true
  });
  res.json(content);
}
