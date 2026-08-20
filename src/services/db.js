import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  limit,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../firebase/config';

// Initial Seeds (Fallback & Auto-Populate)
const DEFAULT_PROJECTS = [
  {
    title: 'Residential Villa',
    lead: 'Bill Higgins',
    client: 'The Glasshouse / Private',
    category: 'Interior',
    type: 'Residential',
    tag: 'Interior Design',
    status: 'Active',
    location: 'Seattle',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsfpEHux6nq8W4-gUypqpTlDvkAEx1eCrtpfHeg7zg19DvRc7TQPckiqe1SbAbZLI8r_nu54zhZl12LYQpMVtoo3SNO-hYuzKe3tonG9srwXBagf4Zhdhg7NQJQR0PC1by-PrPvZe6d8V_YSH4Yiq65yCiIVtjBOFhF952w405eyZLsJDj7S-hBouGY7OK8Ez0UmJrDlextw6sX4KxvHuZfM9ju_b_c97tlz7lzn0RGRZh5WaT4mRH',
    description: 'A sanctuary blending expansive glass panels and natural cedar beam ceilings.',
  },
  {
    title: 'Urban Apartment',
    lead: 'Sarah Connor',
    client: 'Eco Pavilion / City Council',
    category: 'Exterior',
    type: 'Public Space',
    tag: 'Exterior Planning',
    status: 'Active',
    location: 'Portland',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkfOs0MGao3FllHqIA4zfuI1Tolu7MDjY_PPKDlCMSb5CTKHX0uI0hCEDjshyY7jtrR2ugJWE5_FuwGIjhmKQx-RcTdXYOE_FEXrdKUchj_oBLmfwIM7THEg2gVx8pgdvjJsQE6d5xBYp7AH0-baCG1oK96TujlFFPbYw6L6qHG0A-ngJED2MVjNCiVBim263HSozWzBpYjH2sFluho1NN2HjFpOG202cOp0Tej8yHy4ymueI4PQ_6',
    description: 'Isometric exterior development incorporating micro-rooftop gardens.',
  },
  {
    title: 'Boutique Hotel',
    lead: 'David Miller',
    client: 'Atrium Penthouse / Private',
    category: 'Interior',
    type: 'Residential',
    tag: 'Interior Design',
    status: 'Archived',
    location: 'Vancouver',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnWW4fowTcsWACKSLoo62bKjfubRcDR9SO8SOFBhlCBW8jmr6fw0wWGKNwAeRf8wBTRSQ1MkZ_lhevHXoDfvJORdrLR7l9czglw-lC2Y4UoM1aXoBskxvETXc_VhXCtE0q-j3Ms9m4gtHqc-Xrflk_gZtljiT3Ir5e9_9U1DgHyScwDucE9aBiLjZHvhnR9D-lAZgmhZs-XNPDhv547k4Lr8qsXBWcbKVVHNuBLB_II8Bz-AY0MEXI',
    description: 'Luxury hospitality suites with living foliage walls and raw limestone bathrooms.',
  },
  {
    title: 'Eco Retreat',
    lead: 'Elena Rodriguez',
    client: 'Lakeside Cabin / Private',
    category: 'Consultancy',
    type: 'Residential',
    tag: 'Consultancy',
    status: 'Active',
    location: 'Lake Tahoe',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsfpEHux6nq8W4-gUypqpTlDvkAEx1eCrtpfHeg7zg19DvRc7TQPckiqe1SbAbZLI8r_nu54zhZl12LYQpMVtoo3SNO-hYuzKe3tonG9srwXBagf4Zhdhg7NQJQR0PC1by-PrPvZe6d8V_YSH4Yiq65yCiIVtjBOFhF952w405eyZLsJDj7S-hBouGY7OK8Ez0UmJrDlextw6sX4KxvHuZfM9ju_b_c97tlz7lzn0RGRZh5WaT4mRH',
    description: 'Comprehensive environmental feasibility and low-impact timber framing.',
  },
  {
    title: 'Office Space',
    lead: 'Marcus Johnson',
    client: 'TechNova Corporate',
    category: 'Consultancy',
    type: 'Corporate',
    tag: 'Consultancy',
    status: 'Active',
    location: 'San Francisco',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkfOs0MGao3FllHqIA4zfuI1Tolu7MDjY_PPKDlCMSb5CTKHX0uI0hCEDjshyY7jtrR2ugJWE5_FuwGIjhmKQx-RcTdXYOE_FEXrdKUchj_oBLmfwIM7THEg2gVx8pgdvjJsQE6d5xBYp7AH0-baCG1oK96TujlFFPbYw6L6qHG0A-ngJED2MVjNCiVBim263HSozWzBpYjH2sFluho1NN2HjFpOG202cOp0Tej8yHy4ymueI4PQ_6',
    description: 'Biophilic open-plan workplace designed to enhance air quality and focus.',
  },
  {
    title: 'Mountain Cabin',
    lead: 'Aisha Rahman',
    client: 'Alpine Sanctuary',
    category: 'Exterior',
    type: 'Residential',
    tag: 'Exterior Planning',
    status: 'Draft',
    location: 'Aspen',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnWW4fowTcsWACKSLoo62bKjfubRcDR9SO8SOFBhlCBW8jmr6fw0wWGKNwAeRf8wBTRSQ1MkZ_lhevHXoDfvJORdrLR7l9czglw-lC2Y4UoM1aXoBskxvETXc_VhXCtE0q-j3Ms9m4gtHqc-Xrflk_gZtljiT3Ir5e9_9U1DgHyScwDucE9aBiLjZHvhnR9D-lAZgmhZs-XNPDhv547k4Lr8qsXBWcbKVVHNuBLB_II8Bz-AY0MEXI',
    description: 'Heavy timber trusses merged with passive solar orientation and green thermal envelope.',
  },
];

const DEFAULT_STORIES = [
  {
    title: 'The Cliffside Atrium: A Paradigm of Biophilic Integration',
    category: 'Case Studies',
    tag: 'Case Study',
    readTime: '8 min read',
    featured: true,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDsXoaTBRF4pOIGsSTJUVlfZ8bH1p9a-U7l8HQsd8E6ZhxK8SMprw7BanEpfewPoqlixlcJZrttIzJimc7QLkjUjxEo4h2kHwCtQgq3k1yMOlJIdFHq8GIi16n1yXFNBImicR8DA4y7yGC5CfZ3F0fwMqFchj6_Aj3bXgryIOy4Wu1-gVOkjjlCgI92fAGhr4CS4ubQEvRRYs2k9VYyVJkjupABbyZsKf6aV4AcO972F2yaSsv_kMf1',
    excerpt:
      'How we utilized cantilevered timber structures and extensive glass facades to create a living space that breathes with the surrounding ancient forest, reducing energy consumption by 40%.',
    content:
      'Biophilic integration is not simply adding houseplants to an interior; it is the fundamental orchestration of microclimates, daylight orientation, and passive ventilation. In the Cliffside Atrium project, our team engineered an overhang that utilizes geothermal breezes from the valley below, naturally conditioning 6,000 square feet without artificial cooling for eight months of the year.',
  },
  {
    title: 'Mycelium in Modern Construction',
    category: 'Sustainability',
    tag: 'Sustainability',
    readTime: '5 min read',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCZ9BVyDnYYAI7iQvIu3VZrtn5xA6nV6TSdul9UaX6kI8mD08x55EF4JwE-aIFMW8gPu6qYv_eIel9hmsyeQYOW9zfhpZ65JvG-bysdP_26lNwhKmsKSc_k-nhWJ95cdShQe0wn2SQIC_LZ8KA19Bn8FcPVQn8pqWnhy0H7duVulE04QZ1cVi693jFAyRoqvVAY64j--CKKXj8_-HKZPZ87LjGRgykm749L-x1mCbsXCjE_SEHsLDAI',
    excerpt:
      'Exploring the potential of fungi-based composites to replace traditional insulation, offering superior thermal properties and complete biodegradability.',
    content:
      'Fungal root systems can be cultivated into rigid lightweight panels that outperform extruded polystyrene in acoustic dampening and fire resistance while sequestrating carbon permanently in structural partitions.',
  },
  {
    title: 'The Rise of the Corporate Atrium',
    category: 'Trends',
    tag: 'Trends',
    readTime: '6 min read',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAfAp0BRrbS0uM7Z_4h13v5xoBmRVkecRgIAf-vcnMICA0_Wx8XvcTlI2f5fX5EFcMyUJz2bgXpMmVcN4PYHkX39yIhJLQ03FZF2IuCAuEcmXdMjKCdyPxi3cOtascngfOjYipeal36Ib_EnZTKwrrmmsqlIaa1zWNojnQ5kuLAKzYfvRiqdScEAe9w65bFK0LBVzRmAnt5B1W4b7YIZBZnJinxnQds8yJPzFd4C3wAKBjfvtay800c',
    excerpt:
      'Why Fortune 500 companies are replacing traditional lobbies with expansive, plant-filled ecological zones to boost employee wellbeing.',
    content:
      'Workplace productivity rises up to 15% when occupants are afforded visual and physical connectivity with natural flora. We explore the architectural innovations making large indoor forests viable inside metropolitan skyrises.',
  },
  {
    title: 'Urban Canopy: Rethinking Roofscapes',
    category: 'Case Studies',
    tag: 'Case Study',
    readTime: '7 min read',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBzXMnWlx19cJgkDGWgB6ZRv-JtjpCrMhX5Y8VBFYymz15zlkvMV9jwCZNN5QPFVYfhWEQxd5rSK0-ziP0OiMOdFdEIL4ULsEjB25hlm5KKVD5M4UTXFEX6flZyagR7WsuwWePUOjhRdw-P-482tlrUyToISnlM3Br4KsHSBVVXNRud2G5aBRkRd6HVbdz5dsNY96dMFLRe1Pk1KK15jPBxm69QHFi8znCrhw0tHiGkGscz1Q80w4bv',
    excerpt:
      'Transforming barren concrete rooftops into thriving micro-ecosystems that manage stormwater and reduce urban heat island effects.',
    content:
      'Green roofs are the fifth facade of modern architecture. By engineering intensive sub-irrigation layers, our team created self-sustaining rooftop wetlands in dense urban centers.',
  },
  {
    title: 'Dissolving Boundaries',
    category: 'Trends',
    tag: 'Trends',
    readTime: '4 min read',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDAvaAB0ySWHvReMgObzhNZ-S-f9D6V8ahxtYXxEAyomN2DwX-YT6udh_urs0_zVYhM8sO1Mp0pojlE2kKue-AbCntYSPnwiZU4TiwA-8UlhyDNB2QCO0D2OjA8sdmj_x5-aZLoBCR9AlcFL7s08Nbg0qI8W3ZCASQ4mOIdbbjZ4iN0aYriVUksGW4j-1_5kEnPn7GtqThaOCNcT09hAi6CCQN8pY1neQpwLADYyF8Z2XWybxlv6lZj',
    excerpt:
      'The architectural techniques used to blur the lines between interior comfort and exterior wilderness, fostering a deeper connection to nature.',
    content:
      'Through frameless pocket glass partitions and continuous material flooring, we eliminate the visual and psychological thresholds between sheltered luxury and wild natural landscapes.',
  },
];

const DEFAULT_EVENTS = [
  {
    month: 'Oct',
    day: '12',
    title: 'Sustainable Materials Masterclass',
    details: 'Online Webinar • 2:00 PM EST',
    seatsRemaining: 24,
    totalSeats: 100,
    description:
      'A deep technical dive into mycelium composites, cross-laminated timber, and non-toxic earthen plaster finishes for low-carbon residential architecture.',
  },
  {
    month: 'Oct',
    day: '24',
    title: 'Light & Space: Glassmorphism in Architecture',
    details: 'London Studio • 10:00 AM GMT',
    seatsRemaining: 8,
    totalSeats: 30,
    description:
      'Hands-on architectural lighting lab exploring high-transmittance triple-glazed facades, smart solar shading, and biophilic light diffusion.',
  },
  {
    month: 'Nov',
    day: '05',
    title: 'Urban Forestry Integration',
    details: 'New York Gallery • 6:00 PM EST',
    seatsRemaining: 15,
    totalSeats: 50,
    description:
      'Panel discussion on integrating vertical arboretums and stormwater bio-swales in commercial skyscrapers with municipal zoning compliance.',
  },
  {
    month: 'Nov',
    day: '18',
    title: 'Acoustic Ecology in Modern Atriums',
    details: 'Zurich Center • 4:00 PM CET',
    seatsRemaining: 12,
    totalSeats: 40,
    description:
      'Designing soundscapes that blend organic water features and acoustic timber baffling to reduce urban reverberation stress.',
  },
];

/* ----------------------------------------------------
   Auto Seed Data on Startup if Collections are Empty
---------------------------------------------------- */
export async function seedInitialDataIfEmpty() {
  try {
    // 1. Projects
    const projectsCol = collection(db, 'projects');
    const projSnap = await getDocs(query(projectsCol, limit(1)));
    if (projSnap.empty) {
      console.log('Seeding initial projects collection in Firestore...');
      for (const p of DEFAULT_PROJECTS) {
        await addDoc(projectsCol, { ...p, createdAt: serverTimestamp() });
      }
    }

    // 2. Stories / Blog
    const storiesCol = collection(db, 'stories');
    const storiesSnap = await getDocs(query(storiesCol, limit(1)));
    if (storiesSnap.empty) {
      console.log('Seeding initial stories collection in Firestore...');
      for (const s of DEFAULT_STORIES) {
        await addDoc(storiesCol, { ...s, createdAt: serverTimestamp() });
      }
    }

    // 3. Events
    const eventsCol = collection(db, 'events');
    const eventsSnap = await getDocs(query(eventsCol, limit(1)));
    if (eventsSnap.empty) {
      console.log('Seeding initial events collection in Firestore...');
      for (const e of DEFAULT_EVENTS) {
        await addDoc(eventsCol, { ...e, createdAt: serverTimestamp() });
      }
    }
  } catch (error) {
    console.warn('Firestore seeding check (fallback to local if offline):', error);
  }
}

/* ----------------------------------------------------
   Projects CRUD & Real-time Subscriptions
---------------------------------------------------- */
export function subscribeToProjects(onUpdate, onError) {
  const projectsCol = collection(db, 'projects');
  const q = query(projectsCol, orderBy('createdAt', 'desc'));

  return onSnapshot(
    q,
    (snapshot) => {
      if (snapshot.empty) {
        onUpdate(DEFAULT_PROJECTS.map((p, idx) => ({ id: `default-${idx}`, ...p })));
      } else {
        const items = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));
        onUpdate(items);
      }
    },
    (err) => {
      console.warn('Firestore projects listen error, using default data:', err);
      if (onError) onError(err);
      onUpdate(DEFAULT_PROJECTS.map((p, idx) => ({ id: `default-${idx}`, ...p })));
    }
  );
}

export async function addProject(projectData) {
  const projectsCol = collection(db, 'projects');
  const docRef = await addDoc(projectsCol, {
    ...projectData,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function updateProject(id, updateData) {
  const docRef = doc(db, 'projects', id);
  await updateDoc(docRef, {
    ...updateData,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteProject(id) {
  const docRef = doc(db, 'projects', id);
  await deleteDoc(docRef);
}

/* ----------------------------------------------------
   Stories / Blog CRUD & Real-time Subscriptions
---------------------------------------------------- */
export function subscribeToStories(onUpdate, onError) {
  const storiesCol = collection(db, 'stories');
  const q = query(storiesCol, orderBy('createdAt', 'desc'));

  return onSnapshot(
    q,
    (snapshot) => {
      if (snapshot.empty) {
        onUpdate(DEFAULT_STORIES.map((s, idx) => ({ id: `default-${idx}`, ...s })));
      } else {
        const items = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));
        onUpdate(items);
      }
    },
    (err) => {
      console.warn('Firestore stories listen error, using defaults:', err);
      if (onError) onError(err);
      onUpdate(DEFAULT_STORIES.map((s, idx) => ({ id: `default-${idx}`, ...s })));
    }
  );
}

export async function addStory(storyData) {
  const storiesCol = collection(db, 'stories');
  const docRef = await addDoc(storiesCol, {
    ...storyData,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

/* ----------------------------------------------------
   Events & RSVP Subscriptions & Actions
---------------------------------------------------- */
export function subscribeToEvents(onUpdate, onError) {
  const eventsCol = collection(db, 'events');
  const q = query(eventsCol, orderBy('createdAt', 'desc'));

  return onSnapshot(
    q,
    (snapshot) => {
      if (snapshot.empty) {
        onUpdate(DEFAULT_EVENTS.map((e, idx) => ({ id: `default-${idx}`, ...e })));
      } else {
        const items = snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }));
        onUpdate(items);
      }
    },
    (err) => {
      console.warn('Firestore events listen error, using defaults:', err);
      if (onError) onError(err);
      onUpdate(DEFAULT_EVENTS.map((e, idx) => ({ id: `default-${idx}`, ...e })));
    }
  );
}

export async function submitRsvp(rsvpData) {
  const rsvpsCol = collection(db, 'rsvps');
  const docRef = await addDoc(rsvpsCol, {
    ...rsvpData,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

/* ----------------------------------------------------
   Consultations & Quote Inquiries
---------------------------------------------------- */
export async function submitConsultation(consultationData) {
  const consultationsCol = collection(db, 'consultations');
  const docRef = await addDoc(consultationsCol, {
    ...consultationData,
    status: 'Pending Review',
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export function subscribeToConsultations(onUpdate, onError) {
  const col = collection(db, 'consultations');
  const q = query(col, orderBy('createdAt', 'desc'));

  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      onUpdate(items);
    },
    (err) => {
      if (onError) onError(err);
    }
  );
}

export async function updateConsultation(id, data) {
  const docRef = doc(db, 'consultations', id);
  await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
}

export async function deleteConsultation(id) {
  await deleteDoc(doc(db, 'consultations', id));
}

/* -------------------------------------------------------
   RSVPs Subscription
------------------------------------------------------- */
export function subscribeToRsvps(onUpdate, onError) {
  const col = collection(db, 'rsvps');
  const q = query(col, orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
      onUpdate(items);
    },
    (err) => { if (onError) onError(err); }
  );
}

export async function deleteRsvp(id) {
  await deleteDoc(doc(db, 'rsvps', id));
}

/* -------------------------------------------------------
   Events CRUD (admin full control)
------------------------------------------------------- */
export async function addEvent(eventData) {
  const col = collection(db, 'events');
  const docRef = await addDoc(col, { ...eventData, createdAt: serverTimestamp() });
  return docRef.id;
}

export async function updateEvent(id, data) {
  const docRef = doc(db, 'events', id);
  await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
}

export async function deleteEvent(id) {
  await deleteDoc(doc(db, 'events', id));
}

/* -------------------------------------------------------
   Stories CRUD (admin full control)
------------------------------------------------------- */
export async function updateStory(id, data) {
  const docRef = doc(db, 'stories', id);
  await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
}

export async function deleteStory(id) {
  await deleteDoc(doc(db, 'stories', id));
}

/* -------------------------------------------------------
   Team Members CRUD
------------------------------------------------------- */
const DEFAULT_TEAM = [
  {
    name: 'Marcus Vance',
    role: 'Principal Architect',
    email: 'marcus@desynio.com',
    specialty: 'Structural Biophilic Design',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCONSyPYN33gb77r1jOkRYDDMDojkLjRduV8XatG60EuyL4U0-vy3tgCMURjbo8ClM6lwVBeOgTyWehd_pQM8BLWrY_AdkDfTd_vD04tW3zNDLx5v4byRVOAaPpts3T4BqLZJwQdzLHtscO9qE-WsErPm2xDAv6mDUgqRr64C1y5Fs0Bjpsv56JBNtqP2DC8N8Zb2Ehm4dDt2kUeML3J8gitIhZK8ythBPqYbBfG9ZLzFlvjtZG_eDd',
    status: 'Active',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Interior Stylist',
    email: 'elena@desynio.com',
    specialty: 'Sensory Space Curation',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDdMtZp81U6W1kZdIJNO2Y3ra-nrCT-k9kY_AYxqHghmhlwy4uiIH9nxbiWHPgqnnfXC7oHQV1b4oXWsdd25MDRyxWO8gSwgdACwBa0Rk650gVpGUTGsrvNbi3zk2YIAcxxv4Oka9Reag0z9_dYK2j8_bhQzmlQK4S_evsHZ1QCGx-XSrT8cMqQA_YGzkJRfnU8uuRe-aks0mnChBHnHRtvWrEyxl-n9fOZnEqdvR_b4ecb_tt_y5Z9',
    status: 'Active',
  },
  {
    name: 'Aisha Rahman',
    role: 'Site Ecologist',
    email: 'aisha@desynio.com',
    specialty: 'Environmental Feasibility',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCONSyPYN33gb77r1jOkRYDDMDojkLjRduV8XatG60EuyL4U0-vy3tgCMURjbo8ClM6lwVBeOgTyWehd_pQM8BLWrY_AdkDfTd_vD04tW3zNDLx5v4byRVOAaPpts3T4BqLZJwQdzLHtscO9qE-WsErPm2xDAv6mDUgqRr64C1y5Fs0Bjpsv56JBNtqP2DC8N8Zb2Ehm4dDt2kUeML3J8gitIhZK8ythBPqYbBfG9ZLzFlvjtZG_eDd',
    status: 'Active',
  },
];

export function subscribeToTeam(onUpdate, onError) {
  const col = collection(db, 'team');
  const q = query(col, orderBy('createdAt', 'desc'));
  return onSnapshot(
    q,
    (snapshot) => {
      if (snapshot.empty) {
        onUpdate(DEFAULT_TEAM.map((m, i) => ({ id: `default-${i}`, ...m })));
      } else {
        onUpdate(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      }
    },
    (err) => {
      if (onError) onError(err);
      onUpdate(DEFAULT_TEAM.map((m, i) => ({ id: `default-${i}`, ...m })));
    }
  );
}

export async function addTeamMember(memberData) {
  const col = collection(db, 'team');
  const docRef = await addDoc(col, { ...memberData, createdAt: serverTimestamp() });
  return docRef.id;
}

export async function updateTeamMember(id, data) {
  const docRef = doc(db, 'team', id);
  await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
}

export async function deleteTeamMember(id) {
  await deleteDoc(doc(db, 'team', id));
}
