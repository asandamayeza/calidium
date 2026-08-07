import type { Service } from '../App'

// Local images
const IMG = {
  basicInstall:        '/imports/67d7456b-f8e6-4fe4-91ce-bf2df7869e8b.jpeg',
  styledNoCurls:       '/imports/fa7d2948-f60c-47fe-882d-af16fb63b0b9.jpeg',
  styledCurls:         '/imports/eed83894-d653-44ef-a251-755e5e158fd1.jpeg',
  straightCurly:       '/imports/23e70257-2ea2-42f8-ab80-8238d2b2546e.jpeg',
  laceFrontPonytail:   '/imports/7946d0cb-fa29-48fc-8dda-bef35c2e0fb4.jpeg',
  styling:             '/imports/9f2c7d68-c4fd-4222-a7b9-7199a14a5708.jpeg',
  stylingTrim:         '/imports/58db96cf-d2af-4138-8c07-03fc2a18e3dc.jpeg',
  customization:       '/imports/ae3cf81e-fdec-4eea-8719-edca4d9a1c0e.jpeg',
}

export const services: Service[] = [
  // Installation
  {
    id: 'basic-install',
    name: 'Basic Install',
    category: 'Installation',
    price: 'R350',
    duration: '1–2 hrs',
    image: IMG.basicInstall,
  },
  {
    id: 'styled-install-no-curls',
    name: 'Styled Install ',
    category: 'Installation',
    price: 'R450',
    duration: '1–2 hrs',
    image: IMG.styledNoCurls,
  },
  {
    id: 'styled-install-curls',
    name: 'Styled Install + Curls',
    category: 'Installation',
    price: 'R480',
    duration: '2 hrs',
    image: IMG.styledCurls,
  },
  {
    id: 'straight-curly-install',
    name: 'Straight-Curly Hair Install',
    category: 'Installation',
    price: 'R500',
    duration: '2–3 hrs',
    image: IMG.straightCurly,
  },
  {
    id: 'lace-front-ponytail',
    name: 'Lace Front Ponytail Install',
    category: 'Installation',
    price: 'R520',
    duration: '1–2 hrs',
    image: IMG.laceFrontPonytail,
  },
  {
    id: 'styling',
    name: 'Styling (Standalone)',
    category: 'Installation',
    price: 'R150',
    duration: '1 hr',
    image: IMG.styling,
  },
  {
    id: 'styling-trim',
    name: 'Styling & Trim',
    category: 'Installation',
    price: 'R200',
    duration: '1 hr',
    image: IMG.stylingTrim,
  },
  // Wig Services
  {
    id: 'customization',
    name: 'Customization',
    category: 'Wig Services',
    price: 'R300',
    duration: '1–2 hrs',
    image: IMG.customization,
  },
  {
    id: 'wig-wash',
    name: 'Wig Wash',
    category: 'Wig Services',
    price: 'R200',
    duration: '1 hr',
    image: IMG.basicInstall,
  },
  {
    id: 'wig-wash-treat',
    name: 'Wig Wash + Treat',
    category: 'Wig Services',
    price: 'R250',
    duration: '1–2 hrs',
    image: IMG.styledNoCurls,
  },
  {
    id: 'wig-making',
    name: 'Wig Making (Machine)',
    category: 'Wig Services',
    price: 'R400',
    duration: '2–3 hrs',
    image: IMG.styledCurls,
  },
  // Other Services
  {
    id: 'frontal-pondo',
    name: 'Frontal Pondo Install',
    category: 'Other Services',
    price: 'POA',
    duration: '1–2 hrs',
    image: IMG.laceFrontPonytail,
  },
  {
    id: 'braided-pondo',
    name: 'Braided Pondo',
    category: 'Other Services',
    price: 'R170',
    duration: '1 hr',
    image: IMG.styling,
  },
  {
    id: 'sew-in-leave-out',
    name: 'Sew In (Leave Out)',
    category: 'Other Services',
    price: 'R320',
    duration: '2 hrs',
    image: IMG.straightCurly,
  },
  {
    id: 'sew-in-install',
    name: 'Sew In + Install',
    category: 'Other Services',
    price: 'R400',
    duration: '2–3 hrs',
    image: IMG.stylingTrim,
  },
  {
    id: 'wig-coloring',
    name: 'Wig Coloring',
    category: 'Other Services',
    price: 'POA',
    duration: 'Depends on color',
    image: IMG.customization,
  },
]

export const categories = ['All', 'Installation', 'Wig Services', 'Other Services']
