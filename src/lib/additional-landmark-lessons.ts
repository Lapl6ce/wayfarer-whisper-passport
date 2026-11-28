import type { LandmarkLesson } from "./landmark-lessons";

function lesson(data: Omit<LandmarkLesson, "phrases">): LandmarkLesson {
  return {
    ...data,
    phrases: data.steps.map((step) => ({ text: step.you, pronunciation: step.youRomaji, meaning: step.youEn })),
  };
}

// Scripted practice, not current visitor policies. Avoid invented prices or opening hours.
export const ADDITIONAL_LANDMARK_LESSONS: Record<string, LandmarkLesson> = {
  eiffel: lesson({
    id: "eiffel", lang: "fr-FR",
    goal: "Ask about an observation-level ticket and find the lift entrance.",
    person: { name: "Claire", role: "Visitor attendant", hat: "none", outfit: "fill-secondary" }, sky: "fill-water",
    steps: [
      { npc: "Bonjour ! Vous avez déjà un billet ?", npcEn: "Hello! Do you already have a ticket?", you: "Bonjour, je voudrais un billet, s'il vous plaît.", youRomaji: "bon-zhoor, zhuh voo-dreh uhn bee-yeh, seel voo pleh", youEn: "Hello, I'd like a ticket, please." },
      { npc: "Pour quel étage souhaitez-vous un billet ?", npcEn: "Which level would you like a ticket for?", you: "Pour le deuxième étage, s'il vous plaît.", youRomaji: "poor luh duh-zyem eh-tazh, seel voo pleh", youEn: "For the second level, please." },
      { npc: "D'accord. Avez-vous une autre question ?", npcEn: "Of course. Do you have another question?", you: "Où est l'entrée des ascenseurs ?", youRomaji: "oo eh lon-treh deh zah-son-suhr", youEn: "Where is the lift entrance?" },
    ],
    finale: { npc: "Suivez les panneaux « Ascenseurs ». Bonne visite !", npcEn: "Follow the ‘Lifts’ signs. Enjoy your visit!" },
    culture: { home: "You may be used to choosing an attraction ticket at the door.", here: "Ticket options can vary by level and access method.", action: "Check the official ticket options before visiting and ask staff which entrance matches your ticket." },
  }),
  louvre: lesson({
    id: "louvre", lang: "fr-FR",
    goal: "Show a museum reservation and ask about an audio guide.",
    person: { name: "Marc", role: "Museum welcome staff", hat: "none", outfit: "fill-secondary" }, sky: "fill-accent",
    steps: [
      { npc: "Bonjour ! Avez-vous une réservation ?", npcEn: "Hello! Do you have a reservation?", you: "Oui, voici ma réservation.", youRomaji: "wee, vwah-see mah reh-zehr-vah-syon", youEn: "Yes, here is my reservation." },
      { npc: "Merci. Gardez votre billet à portée de main.", npcEn: "Thank you. Keep your ticket handy.", you: "Où puis-je prendre un audioguide ?", youRomaji: "oo pwee-zhuh prondr uhn oh-dyoh-geed", youEn: "Where can I get an audio guide?" },
      { npc: "Le personnel à l'accueil peut vous aider.", npcEn: "The reception staff can help you.", you: "Est-ce qu'il y en a en anglais ?", youRomaji: "ess keel ee on ah on ong-leh", youEn: "Is there one in English?" },
    ],
    finale: { npc: "Demandez les langues disponibles à l'accueil. Bonne visite !", npcEn: "Ask reception about the available languages. Enjoy your visit!" },
    culture: { home: "Some museums let you arrive without choosing an entry time.", here: "A busy museum visit can involve reservations and entry checks.", action: "Check the official booking instructions, keep your ticket ready, and ask staff about guides rather than assuming availability." },
  }),
  liberty: lesson({
    id: "liberty", lang: "en-US",
    goal: "Show a Statue of Liberty ferry booking and ask where to board.",
    person: { name: "Morgan", role: "Ferry attendant", hat: "cap", outfit: "fill-secondary" }, sky: "fill-water",
    steps: [
      { npc: "Hi! Do you have a ferry reservation?", npcEn: "Hello! Have you booked your ferry trip?", you: "Yes, here is my reservation.", youRomaji: "yes, heer iz my rez-er-vay-shun", youEn: "Show your booking." },
      { npc: "Thanks. Please have your ticket ready for the entry check.", npcEn: "Thank you. Keep your ticket ready to show staff.", you: "Where is the boarding line?", youRomaji: "wehr iz thuh bor-ding line", youEn: "Ask where to queue for the ferry." },
      { npc: "Follow the boarding signs and the staff's directions.", npcEn: "Use the signs and ask staff to find the correct line.", you: "Is this the ferry to Liberty Island?", youRomaji: "iz this thuh feh-ree too lib-er-tee eye-land", youEn: "Confirm the ferry's destination." },
    ],
    finale: { npc: "Yes. Keep your ticket handy, and enjoy your trip!", npcEn: "Yes. Keep your ticket ready and have a good visit!" },
    culture: { home: "A harbour sightseeing trip may have a simple boarding queue.", here: "A Statue of Liberty visit includes ferry boarding and security procedures.", action: "Use the official ferry booking service and check its current boarding and security instructions before you travel." },
  }),
  empire: lesson({
    id: "empire", lang: "en-US",
    goal: "Confirm your observatory booking and ask where to enter.",
    person: { name: "Taylor", role: "Observatory welcome staff", hat: "none", outfit: "fill-secondary" }, sky: "fill-sakura",
    steps: [
      { npc: "Welcome! Do you have a ticket for the observatory?", npcEn: "Hello! Have you booked the observation deck?", you: "Yes, I have a reservation for today.", youRomaji: "yes, eye hav uh rez-er-vay-shun for tuh-day", youEn: "Confirm you have a booking." },
      { npc: "Please show me the time on your ticket.", npcEn: "Please show your booked entry time.", you: "Here is my ticket. Is this the right entrance?", youRomaji: "heer iz my tik-it. iz this thuh right en-truns", youEn: "Show your ticket and confirm the entrance." },
      { npc: "Yes. Please follow the observatory signs.", npcEn: "Yes. Follow the signs for the observation deck.", you: "Where should I go for the security check?", youRomaji: "wehr shood eye go for thuh suh-kyoor-uh-tee chek", youEn: "Ask where to go for screening." },
    ],
    finale: { npc: "The staff at the entry line will guide you. Enjoy the view!", npcEn: "Ask the staff in the entry queue for directions. Enjoy your visit!" },
    culture: { home: "You may be used to walking into a viewpoint without a booking.", here: "Observation-deck visits can have timed entry and security checks.", action: "Check your booking details and current entry instructions, and leave time for the queue." },
  }),
  "bellas-artes": lesson({
    id: "bellas-artes", lang: "es-MX",
    goal: "Ask about a museum admission ticket and photography guidance.",
    person: { name: "Elena", role: "Museum attendant", hat: "none", outfit: "fill-matcha" }, sky: "fill-accent",
    steps: [
      { npc: "¡Hola! ¿Quiere visitar el museo?", npcEn: "Hello! Would you like to visit the museum?", you: "Sí, una entrada para el museo, por favor.", youRomaji: "see, OO-nah en-TRAH-dah PAH-rah el moo-SEH-oh, por fah-VOR", youEn: "Yes, one museum admission ticket, please." },
      { npc: "Claro. ¿Tiene alguna pregunta?", npcEn: "Of course. Do you have a question?", you: "¿Dónde está la entrada a las salas?", youRomaji: "DON-deh es-TAH lah en-TRAH-dah ah lahs SAH-lahs", youEn: "Where is the entrance to the galleries?" },
      { npc: "Siga los letreros del museo.", npcEn: "Follow the museum signs.", you: "¿Se pueden tomar fotos?", youRomaji: "seh PWEH-den toh-MAR FOH-tohs", youEn: "May we take photos?" },
    ],
    finale: { npc: "Pregunte al personal de cada sala. ¡Disfrute su visita!", npcEn: "Ask the staff in each gallery. Enjoy your visit!" },
    culture: { home: "You may use the same ticket for every part of a cultural venue.", here: "At a venue with museums and performances, admission can depend on what you want to see.", action: "Specify that you want the museum, and check the posted photography rules in each gallery." },
  }),
  chapultepec: lesson({
    id: "chapultepec", lang: "es-MX",
    goal: "Ask about a castle museum ticket and find the visitor entrance.",
    person: { name: "Andrés", role: "Museum welcome staff", hat: "cap", outfit: "fill-secondary" }, sky: "fill-matcha",
    steps: [
      { npc: "¡Buenos días! ¿Va a visitar el castillo?", npcEn: "Good morning! Are you visiting the castle?", you: "Sí, ¿dónde puedo comprar una entrada?", youRomaji: "see, DON-deh PWEH-doh kom-PRAR OO-nah en-TRAH-dah", youEn: "Yes, where can I buy an admission ticket?" },
      { npc: "Pregunte en la taquilla del museo.", npcEn: "Ask at the museum ticket office.", you: "¿Dónde está la entrada al museo?", youRomaji: "DON-deh es-TAH lah en-TRAH-dah al moo-SEH-oh", youEn: "Where is the museum entrance?" },
      { npc: "Siga los letreros hacia el castillo.", npcEn: "Follow the signs towards the castle.", you: "¿Hay un lugar para descansar en el camino?", youRomaji: "eye oon loo-GAR PAH-rah des-kan-SAR en el kah-MEE-noh", youEn: "Is there somewhere to rest along the way?" },
    ],
    finale: { npc: "El personal puede indicarle dónde descansar. ¡Que disfrute la visita!", npcEn: "The staff can show you where to rest. Enjoy your visit!" },
    culture: { home: "Some museums have a visitor entrance directly beside the street.", here: "A castle visit can involve an uphill approach before reaching the museum.", action: "Wear comfortable shoes, check the official access information, and ask staff if you need a resting place or access assistance." },
  }),
};