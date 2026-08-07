import { PrismaClient, WeaknessKind } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // ---------------------------------------------------------------------
  // learner
  // ---------------------------------------------------------------------
  const learner = await prisma.learner.create({
    data: {
      nativeLang: "pt-BR",
      targetLevel: "B2",
      goals: ["ace senior backend interviews", "relocate to Portugal"],
    },
  });

  // ---------------------------------------------------------------------
  // decks
  // ---------------------------------------------------------------------
  const techDeck = await prisma.deck.create({
    data: {
      learnerId: learner.id,
      name: "Tech Interview Vocab",
      domain: "tech interview",
    },
  });

  const dailyDeck = await prisma.deck.create({
    data: {
      learnerId: learner.id,
      name: "Daily English",
      domain: "daily",
    },
  });

  // ---------------------------------------------------------------------
  // cards
  // ---------------------------------------------------------------------
  const [cardIdempotency, cardBackpressure, cardTradeoff, cardSmalltalk, cardApology] =
    await Promise.all([
      prisma.card.create({
        data: {
          deckId: techDeck.id,
          sourceText: "idempotência",
          targetText: "idempotency",
          ipa: "/ˌaɪ.dəmˈpoʊ.tən.si/",
          tags: ["backend", "distributed-systems"],
        },
      }),
      prisma.card.create({
        data: {
          deckId: techDeck.id,
          sourceText: "contrapressão",
          targetText: "backpressure",
          ipa: "/ˈbæk.prɛ.ʃər/",
          tags: ["backend", "messaging"],
        },
      }),
      prisma.card.create({
        data: {
          deckId: techDeck.id,
          sourceText: "solução de compromisso",
          targetText: "trade-off",
          ipa: "/ˈtreɪd.ɔf/",
          tags: ["system-design"],
        },
      }),
      prisma.card.create({
        data: {
          deckId: dailyDeck.id,
          sourceText: "bate-papo informal",
          targetText: "small talk",
          ipa: "/ˈsmɔːl.tɔːk/",
          tags: ["social"],
        },
      }),
      prisma.card.create({
        data: {
          deckId: dailyDeck.id,
          sourceText: "peço desculpas pelo atraso",
          targetText: "sorry for the delay",
          tags: ["email", "workplace"],
        },
      }),
    ]);

  // ---------------------------------------------------------------------
  // srs_state — one row per (card, learner)
  // ---------------------------------------------------------------------
  const now = new Date();
  const inThreeDays = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);

  await prisma.srsState.createMany({
    data: [
      {
        cardId: cardIdempotency.id,
        learnerId: learner.id,
        ease: 2.6,
        intervalDays: 3,
        dueAt: inThreeDays,
        reps: 2,
        lapses: 0,
      },
      {
        cardId: cardBackpressure.id,
        learnerId: learner.id,
        ease: 2.3,
        intervalDays: 1,
        dueAt: yesterday, // overdue — should surface first in the queue
        reps: 1,
        lapses: 1,
      },
      {
        cardId: cardTradeoff.id,
        learnerId: learner.id,
        ease: 2.5,
        intervalDays: 0,
        dueAt: now, // brand new card, due immediately
        reps: 0,
        lapses: 0,
      },
      {
        cardId: cardSmalltalk.id,
        learnerId: learner.id,
        ease: 2.5,
        intervalDays: 0,
        dueAt: now,
        reps: 0,
        lapses: 0,
      },
      {
        cardId: cardApology.id,
        learnerId: learner.id,
        ease: 2.5,
        intervalDays: 0,
        dueAt: now,
        reps: 0,
        lapses: 0,
      },
    ],
  });

  // ---------------------------------------------------------------------
  // attempts — a couple of pepe-retrieval attempts against real cards
  // ---------------------------------------------------------------------
  await prisma.attempt.createMany({
    data: [
      {
        learnerId: learner.id,
        skillId: "pepe-retrieval",
        cardId: cardIdempotency.id,
        payloadJson: { revealed: false, typed: "idempotency" },
        score: 5,
        latencyMs: 2400,
      },
      {
        learnerId: learner.id,
        skillId: "pepe-retrieval",
        cardId: cardBackpressure.id,
        payloadJson: { revealed: true, typed: "back pressure" },
        score: 1,
        latencyMs: 9100,
      },
    ],
  });

  // ---------------------------------------------------------------------
  // weakness — one illustrative row from the Diagnostician
  // ---------------------------------------------------------------------
  await prisma.weakness.create({
    data: {
      learnerId: learner.id,
      kind: WeaknessKind.lexical_gap,
      key: "backpressure",
      severity: 0.7,
      lastSeenAt: now,
    },
  });

  // ---------------------------------------------------------------------
  // session + agent_run — one illustrative Curator-planned session
  // ---------------------------------------------------------------------
  const session = await prisma.session.create({
    data: {
      learnerId: learner.id,
      planJson: {
        skills: ["pepe-retrieval"],
        targetMinutes: 10,
        energyLevel: "normal",
      },
      startedAt: yesterday,
      completedAt: now,
    },
  });

  await prisma.agentRun.create({
    data: {
      sessionId: session.id,
      agentId: "curator",
      model: "gpt-4o-mini",
      tokens: 512,
      costCents: 1,
      latencyMs: 830,
    },
  });

  console.log("Seed complete:");
  console.log(`  learner:  ${learner.id}`);
  console.log(`  decks:    ${techDeck.id}, ${dailyDeck.id}`);
  console.log(`  cards:    5`);
  console.log(`  session:  ${session.id}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
