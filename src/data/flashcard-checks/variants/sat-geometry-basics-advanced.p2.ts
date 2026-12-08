import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-geometry-basics-advanced`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A rate problem asks 'how many HOURS' but gives the rate per minute, or mixes liters with cubic meters.`]: {
    kind: 'calc',
    more: [
      {
        question: r`A shipping carton measures $2$ feet by $1$ foot by $1$ foot. What is its volume in cubic inches? ($1$ foot $= 12$ inches.)`,
        options: [r`$288$`, r`$3456$`, r`$24$`, r`$1728$`],
        correctAnswer: 1,
        explanation: r`Convert each length first: $24 \times 12 \times 12 = 3456$ cubic inches, which is $2 \times 1728$. The value $288$ multiplies the $2$ cubic feet by $144$, the factor for square units. The value $24$ multiplies by $12$, and $1728$ is only one cubic foot.`,
      },
      {
        question: r`An empty aquarium measures $80$ cm by $50$ cm by $30$ cm inside. A hose adds water at a constant $8$ liters per minute. ($1$ liter $= 1000$ cubic centimeters.) How many minutes does it take to fill the aquarium?`,
        options: [r`$150$`, r`$15{,}000$`, r`$960$`, r`$15$`],
        correctAnswer: 3,
        explanation: r`The volume is $80 \times 50 \times 30 = 120{,}000$ cubic centimeters, or $120$ liters, and $120 \div 8 = 15$ minutes. The value $150$ treats a liter as $100$ cubic centimeters. The value $15{,}000$ divides cubic centimeters by liters per minute with no conversion, and $960$ multiplies $120$ by $8$.`,
      },
      {
        question: r`A pool contains $90$ cubic meters of water. It drains at a constant $5$ liters per second. ($1$ cubic meter $= 1000$ liters.) How many hours does it take to empty the pool?`,
        options: [r`$5$`, r`$300$`, r`$18$`, r`$18{,}000$`],
        correctAnswer: 0,
        explanation: r`The pool holds $90{,}000$ liters, so draining takes $90{,}000 \div 5 = 18{,}000$ seconds, which is $300$ minutes or $5$ hours. The value $18{,}000$ is the time in seconds and $300$ is the time in minutes. The value $18$ divides $90$ by $5$ with no conversion at all.`,
      },
      {
        question: r`An empty tank that holds $3$ cubic meters must be filled in exactly $2$ hours by a pump working at a constant rate. ($1$ cubic meter $= 1000$ liters.) What rate, in liters per minute, is needed?`,
        options: [r`$1500$`, r`$150$`, r`$0.025$`, r`$25$`],
        correctAnswer: 3,
        explanation: r`The tank holds $3000$ liters and $2$ hours is $120$ minutes, so the rate is $3000 \div 120 = 25$ liters per minute. The value $1500$ is the rate in liters per hour. The value $150$ divides by $20$, and $0.025$ leaves the volume in cubic meters.`,
      },
      {
        question: r`A pump moves water at a constant $20$ liters per minute for $1.5$ hours. ($1$ cubic meter $= 1000$ liters.) How many cubic meters of water does it move?`,
        options: [r`$1800$`, r`$30$`, r`$1.8$`, r`$0.03$`],
        correctAnswer: 2,
        explanation: r`The time is $90$ minutes, so the pump moves $20 \times 90 = 1800$ liters, which is $1.8$ cubic meters. The value $1800$ is the amount in liters. The value $30$ multiplies $20$ by $1.5$ without converting hours to minutes, and $0.03$ then divides that by $1000$.`,
      },
      {
        question: r`A patio needs $54$ cubic feet of concrete, and concrete is ordered by the cubic yard. ($1$ yard $= 3$ feet.) How many cubic yards are needed?`,
        options: [r`$18$`, r`$6$`, r`$1458$`, r`$2$`],
        correctAnswer: 3,
        explanation: r`A cubic yard is $3^{3} = 27$ cubic feet, so $54 \div 27 = 2$ cubic yards. The value $18$ divides by $3$, the factor for lengths, and $6$ divides by $9$, the factor for areas. The value $1458$ multiplies by $27$ when it should divide.`,
      },
    ],
  },
  [r`A composite item: a cube with a sphere removed, or a cone filled partway. What must you decide before computing?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A sphere of volume $36\pi$ cubic inches is carved from a wooden block of volume $216$ cubic inches, and the rest of the wood is discarded. Which expression gives the volume, in cubic inches, of the wood that is discarded?`,
        options: [r`$216 - 36\pi$`, r`$216 + 36\pi$`, r`$36\pi$`, r`$216$`],
        correctAnswer: 0,
        explanation: r`The discarded wood is the leftover, the block minus the sphere: $216 - 36\pi$. The expression $36\pi$ is the sphere, the piece that is kept. The value $216$ is the whole block, and adding the two volumes has no meaning here.`,
      },
      {
        question: r`A tank holds $800$ liters when full and now contains $300$ liters. A question asks how many more liters are needed to fill it, and a student answers $300$. What went wrong?`,
        options: [r`They reported the water present, not the empty space.`, r`They reported the full capacity, not the empty space.`, r`They added the water present to the tank's capacity.`, r`They took the empty space away from the capacity twice.`],
        correctAnswer: 0,
        explanation: r`The question wants the empty space, $800 - 300 = 500$ liters, and $300$ is the other piece, the water already in the tank. The full capacity would be $800$, adding would give $1100$, and subtracting the empty space twice would give a negative number.`,
      },
    ],
  },
  [r`Inside dimensions: an open-top box has walls and a base that are each $2$ cm thick. How do you get the inside length, width and height from the outside ones?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A closed storage cube measures $12$ inches along each outside edge. Its walls, base and lid are each $1$ inch thick. What is the volume of the space inside, in cubic inches?`,
        options: [r`$1728$`, r`$1000$`, r`$1331$`, r`$1100$`],
        correctAnswer: 1,
        explanation: r`With a lid, every dimension loses the thickness twice: $10 \times 10 \times 10 = 1000$. The value $1728$ uses the outside edges. The value $1331$ takes the thickness off each dimension only once, and $1100$ treats the cube as open, taking only the base off the height.`,
      },
      {
        question: r`An open-top cylindrical pot has an outer radius of $10$ cm and an outer height of $12$ cm. Its wall and its base are each $2$ cm thick. What is the volume of the inside of the pot, in cubic centimeters?`,
        options: [r`$1200\pi$`, r`$640\pi$`, r`$360\pi$`, r`$768\pi$`],
        correctAnswer: 1,
        explanation: r`The wall comes off the radius once and the base comes off the height: $\pi(8)^{2}(10) = 640\pi$. The value $1200\pi$ uses the outside dimensions. The value $360\pi$ takes the wall off the radius twice, and $768\pi$ leaves the base in the height.`,
      },
      {
        question: r`A cylindrical pipe has an outer diameter of $20$ cm and a wall that is $1$ cm thick all the way around. What is the radius, in centimeters, of the opening inside the pipe?`,
        options: [r`$19$`, r`$9$`, r`$18$`, r`$9.5$`],
        correctAnswer: 1,
        explanation: r`The outer radius is $10$ and the wall comes off the radius once, so the inner radius is $9$. The value $18$ is the inner diameter and $19$ takes the wall off the diameter only once. The value $9.5$ is half of $19$.`,
      },
      {
        question: r`An open-top plastic bin measures $70$ cm by $50$ cm by $35$ cm on the outside. Its walls and base are each $5$ cm thick. How many liters does the bin hold? ($1$ liter $= 1000$ cubic centimeters.)`,
        options: [r`$122.5$`, r`$60$`, r`$72$`, r`$87.75$`],
        correctAnswer: 2,
        explanation: r`Inside, the bin is $60 \times 40 \times 30 = 72{,}000$ cubic centimeters, or $72$ liters. The value $122.5$ uses the outside dimensions. The value $60$ takes $10$ off the height as well, and $87.75$ takes only $5$ off the length and the width.`,
      },
      {
        question: r`An open-top planter must measure $30$ cm by $20$ cm by $10$ cm on the inside. Its walls and base will each be $3$ cm thick. What are its outside measurements, in centimeters?`,
        options: [r`$33$ by $23$ by $13$`, r`$36$ by $26$ by $16$`, r`$36$ by $26$ by $13$`, r`$33$ by $23$ by $10$`],
        correctAnswer: 2,
        explanation: r`Length and width each gain two walls, $6$ cm, and the height gains only the base, $3$ cm: $36$ by $26$ by $13$. Adding $3$ to the length and width counts one wall. Adding $6$ to the height counts a lid that is not there, and leaving the height at $10$ forgets the base.`,
      },
      {
        question: r`An open-top concrete box measures $10$ feet by $10$ feet by $6$ feet on the outside. Its walls and base are each $1$ foot thick. What is the volume of the concrete in the box, in cubic feet?`,
        options: [r`$320$`, r`$344$`, r`$280$`, r`$600$`],
        correctAnswer: 2,
        explanation: r`The outside volume is $600$ and the inside is $8 \times 8 \times 5 = 320$, so the concrete is $600 - 320 = 280$. The value $320$ is the empty inside, the other piece. The value $344$ takes $2$ off the height, and $600$ is a solid block with no hollow.`,
      },
    ],
  },
  [r`What stays the same: a solid is melted and recast, with no loss, as a different shape. What carries over, and what does not?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A solid metal cube with edges of $6$ cm is melted and recast, with no loss, as a rectangular block whose base is $9$ cm by $8$ cm. What is the height of the block, in centimeters?`,
        options: [r`$6$`, r`$3$`, r`$24$`, r`$27$`],
        correctAnswer: 1,
        explanation: r`The volume $6^{3} = 216$ carries over, so the height is $216 \div (9 \times 8) = 216 \div 72 = 3$. The value $6$ assumes the height carries over. The value $24$ divides by only the $9$ cm edge of the base, and $27$ divides by only the $8$ cm edge.`,
      },
      {
        question: r`A solid block of putty measuring $1$ cm by $3$ cm by $9$ cm is reshaped, with no loss, into a single cube. What is the total surface area of the cube, in square centimeters?`,
        options: [r`$78$`, r`$54$`, r`$27$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`The volume $1 \times 3 \times 9 = 27$ carries over, so the cube has edge $3$ and surface area $6(3)^{2} = 54$. The value $78$ is the surface area of the original block, which does not carry over. The value $27$ is the conserved volume, and $9$ is one face of the cube.`,
      },
      {
        question: r`A solid lead sphere of radius $6$ cm is melted and recast, with no loss, as a cylinder of radius $6$ cm. What is the height of the cylinder, in centimeters? (The volume of a sphere is $\frac{4}{3}\pi r^{3}$.)`,
        options: [r`$8$`, r`$6$`, r`$12$`, r`$4$`],
        correctAnswer: 0,
        explanation: r`The sphere's volume is $\frac{4}{3}\pi(216) = 288\pi$, and $\pi(6)^{2}h = 288\pi$ gives $h = 8$. The value $6$ leaves off the $\frac{4}{3}$. The value $12$ assumes the cylinder is as tall as the sphere, and $4$ is the height of a cylinder made from half of the sphere.`,
      },
      {
        question: r`A solid steel cylinder of radius $2$ cm and height $9$ cm is melted and recast, with no loss, into solid balls of radius $1$ cm. How many balls are made? (The volume of a sphere is $\frac{4}{3}\pi r^{3}$.)`,
        options: [r`$36$`, r`$27$`, r`$48$`, r`$9$`],
        correctAnswer: 1,
        explanation: r`The cylinder's volume is $\pi(2)^{2}(9) = 36\pi$ and each ball is $\frac{4}{3}\pi$, so there are $36\pi \div \frac{4}{3}\pi = 27$ balls. The value $36$ leaves off the $\frac{4}{3}$. The value $48$ multiplies by $\frac{4}{3}$ when it should divide, and $9$ just compares the height with the radius.`,
      },
      {
        question: r`A solid cone of radius $6$ inches and height $9$ inches is melted and recast, with no loss, as a cylinder of radius $3$ inches. What is the height of the cylinder, in inches?`,
        options: [r`$36$`, r`$12$`, r`$9$`, r`$3$`],
        correctAnswer: 1,
        explanation: r`The cone's volume is $\frac{1}{3}\pi(36)(9) = 108\pi$, and $\pi(3)^{2}h = 108\pi$ gives $h = 12$. The value $36$ leaves the $\frac{1}{3}$ off the cone. The value $9$ assumes the height carries over, and $3$ divides by $36$ in place of $9$.`,
      },
      {
        question: r`A solid cone of radius $3$ cm and height $12$ cm is melted and recast, with no loss, as a cylinder of radius $3$ cm. What is the area of the curved side of the cylinder, in square centimeters?`,
        options: [r`$36\pi$`, r`$72\pi$`, r`$24\pi$`, r`$42\pi$`],
        correctAnswer: 2,
        explanation: r`The volume $\frac{1}{3}\pi(9)(12) = 36\pi$ carries over, so $9\pi h = 36\pi$ and $h = 4$; the side has area $2\pi(3)(4) = 24\pi$. The value $36\pi$ is the conserved volume reported as an area. The value $72\pi$ keeps the cone's height $12$, and $42\pi$ adds the two circular ends.`,
      },
    ],
  },
  [r`A blend: two liquids with different densities are mixed and the volumes add. How do you find the density of the blend?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A juice bar mixes $2$ liters of a syrup with density $1.5$ kilograms per liter and $3$ liters of water with density $1.0$ kilogram per liter. The volumes add with no loss. What is the density of the mixture, in kilograms per liter?`,
        options: [r`$1.25$`, r`$1.3$`, r`$2.5$`, r`$1.2$`],
        correctAnswer: 3,
        explanation: r`The total mass is $2(1.5) + 3(1.0) = 6$ kilograms in $5$ liters, so the density is $6 \div 5 = 1.2$. The value $1.25$ averages the two densities, which works only for equal volumes. The value $1.3$ swaps the two volumes, and $2.5$ adds the densities.`,
      },
      {
        question: r`A jeweler combines $900$ grams of a metal with density $9$ grams per cubic centimeter and $150$ grams of a metal with density $3$ grams per cubic centimeter. The volumes add with no loss. What is the density of the alloy, in grams per cubic centimeter?`,
        options: [r`$6$`, r`$5$`, r`$12$`, r`$7$`],
        correctAnswer: 3,
        explanation: r`The volumes are $900 \div 9 = 100$ and $150 \div 3 = 50$ cubic centimeters, so the density is $1050 \div 150 = 7$. The value $6$ averages the two densities. The value $5$ swaps the two volumes, and $12$ adds the densities.`,
      },
      {
        question: r`A painter blends $360$ grams of a thinner with density $0.9$ grams per milliliter and $660$ grams of a paint with density $1.1$ grams per milliliter. The volumes add with no loss. What is the volume of the blend, in milliliters?`,
        options: [r`$1020$`, r`$1050$`, r`$1000$`, r`$990$`],
        correctAnswer: 2,
        explanation: r`Each volume is mass divided by density: $360 \div 0.9 = 400$ and $660 \div 1.1 = 600$, a total of $1000$ milliliters. The value $1020$ is the total mass, as if the average density of $1.0$ applied. The value $1050$ multiplies each mass by its density, and $990$ multiplies each mass by the other liquid's density.`,
      },
      {
        question: r`A cook blends $600$ grams of honey with density $1.5$ grams per milliliter and $100$ grams of water with density $1.0$ gram per milliliter. The volumes add with no loss. What is the mass, in grams, of a $50$-milliliter sample of the blend?`,
        options: [r`$62.5$`, r`$50$`, r`$70$`, r`$75$`],
        correctAnswer: 2,
        explanation: r`The volumes are $400$ and $100$ milliliters, so the density is $700 \div 500 = 1.4$ and the sample has mass $50 \times 1.4 = 70$. The value $62.5$ averages the densities to get $1.25$. The value $50$ ignores density, and $75$ uses the honey's density alone.`,
      },
      {
        question: r`Equal volumes of a liquid with density $0.7$ grams per milliliter and a liquid with density $1.3$ grams per milliliter are blended. The volumes add with no loss. What is the density of the blend, in grams per milliliter?`,
        options: [r`$0.91$`, r`$1.00$`, r`$2.00$`, r`$0.60$`],
        correctAnswer: 1,
        explanation: r`With a volume $V$ of each, the mass is $0.7V + 1.3V = 2V$ in a volume of $2V$, so the density is $1.00$. This is the one case where averaging the densities is right. The value $0.91$ is the result for equal masses, $2.00$ adds the densities, and $0.60$ subtracts them.`,
      },
      {
        question: r`A foundry combines $300$ grams of a metal with density $2$ grams per cubic centimeter and $300$ grams of a metal with density $3$ grams per cubic centimeter. The volumes add with no loss. What is the density of the alloy, in grams per cubic centimeter?`,
        options: [r`$2.5$`, r`$2.6$`, r`$5$`, r`$2.4$`],
        correctAnswer: 3,
        explanation: r`The volumes are $300 \div 2 = 150$ and $300 \div 3 = 100$ cubic centimeters, so the density is $600 \div 250 = 2.4$. The value $2.5$ averages the densities, which fails here because the volumes differ. The value $2.6$ swaps the two volumes, and $5$ adds the densities.`,
      },
    ],
  },
  [r`The density changes: a substance melts or hardens and its density changes. What is conserved, and how do you get the new volume?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A foundry pours $600$ grams of liquid metal with a density of $6$ grams per cubic centimeter into a mold with a $4$ cm by $5$ cm rectangular base. The metal hardens to a density of $7.5$ grams per cubic centimeter. How tall, in centimeters, is the solid block?`,
        options: [r`$5$`, r`$30$`, r`$3.2$`, r`$4$`],
        correctAnswer: 3,
        explanation: r`Mass is conserved, so the solid has volume $600 \div 7.5 = 80$ cubic centimeters and height $80 \div 20 = 4$. The value $5$ carries over the liquid's volume, $100$. The value $30$ uses the mass as a volume, and $3.2$ scales the height $4$ by the density ratio a second time.`,
      },
      {
        question: r`A can holds $90$ grams of liquid sealant with a density of $0.9$ grams per cubic centimeter. Sprayed out, it expands, with no loss of mass, into a foam with a density of $0.03$ grams per cubic centimeter. What is the volume of the foam, in cubic centimeters?`,
        options: [r`$3000$`, r`$100$`, r`$300$`, r`$2.7$`],
        correctAnswer: 0,
        explanation: r`The mass stays at $90$ grams, so the foam's volume is $90 \div 0.03 = 3000$. The value $100$ is the liquid's volume, which is not conserved. The value $300$ misplaces the decimal point in the division, and $2.7$ multiplies the mass by the new density.`,
      },
      {
        question: r`A block of resin has a density of $1.5$ grams per cubic centimeter. It melts, with no loss of mass, into a liquid with a density of $1.0$ gram per cubic centimeter. The liquid's volume is how many times the block's volume?`,
        options: [r`$\frac{2}{3}$`, r`$1$`, r`$1.5$`, r`$2.5$`],
        correctAnswer: 2,
        explanation: r`With mass $m$, the volumes are $\frac{m}{1.5}$ and $\frac{m}{1.0}$, so the ratio is $1.5$: a lower density means a larger volume. The value $\frac{2}{3}$ inverts the ratio. The value $1$ assumes the volume is conserved, and $2.5$ adds the densities.`,
      },
      {
        question: r`A solid ingot has a volume of $200$ cubic centimeters and a density of $3.0$ grams per cubic centimeter. It is melted, with no loss of mass, into a liquid with a density of $2.5$ grams per cubic centimeter. What is the volume of the liquid, in cubic centimeters?`,
        options: [r`$240$`, r`$200$`, r`$600$`, r`$500$`],
        correctAnswer: 0,
        explanation: r`The mass is $200 \times 3.0 = 600$ grams and it is conserved, so the liquid's volume is $600 \div 2.5 = 240$. The value $200$ carries the old volume over. The value $600$ is the mass, and $500$ multiplies the old volume by the new density.`,
      },
      {
        question: r`A block of packing foam has a mass of $240$ grams and a volume of $800$ cubic centimeters. It is compressed, with no loss of mass, to a volume of $300$ cubic centimeters. What is the density of the compressed foam, in grams per cubic centimeter?`,
        options: [r`$0.8$`, r`$0.3$`, r`$1.25$`, r`$0.375$`],
        correctAnswer: 0,
        explanation: r`The mass is still $240$ grams, so the density is $240 \div 300 = 0.8$. The value $0.3$ is the density before compression, $240 \div 800$. The value $1.25$ inverts the division, and $0.375$ divides one volume by the other.`,
      },
      {
        question: r`A chocolatier pours $720$ grams of melted chocolate with a density of $1.2$ grams per cubic centimeter into a tray with a $10$ cm by $8$ cm rectangular base. It sets, with no loss of mass, to a density of $1.5$ grams per cubic centimeter. How deep, in centimeters, is the solid chocolate?`,
        options: [r`$6$`, r`$7.5$`, r`$9$`, r`$4.8$`],
        correctAnswer: 0,
        explanation: r`The solid's volume is $720 \div 1.5 = 480$ cubic centimeters, and $480 \div 80 = 6$. The value $7.5$ uses the liquid's volume, $720 \div 1.2 = 600$, as if volume were conserved. The value $9$ uses the mass as a volume, and $4.8$ applies the density ratio to the correct depth again.`,
      },
    ],
  },
  [r`A tank fills at a constant rate, and the question asks how much longer it takes after the first $30$ minutes. What is the set-up?`]: {
    kind: 'calc',
    more: [
      {
        question: r`An empty barrel holds $600$ liters. A hose adds water at a constant $8$ liters per minute. How many more minutes after the first $25$ minutes does it take to fill the barrel?`,
        options: [r`$75$`, r`$400$`, r`$50$`, r`$25$`],
        correctAnswer: 2,
        explanation: r`The first $25$ minutes add $200$ liters, leaving $400$, and $400 \div 8 = 50$ minutes. The value $75$ is the whole fill time. The value $400$ is the number of liters still needed, not a time, and $25$ is the time already passed.`,
      },
      {
        question: r`An empty tank measures $3$ meters by $2$ meters by $1.5$ meters. Water is added at a constant $150$ liters per minute. ($1$ cubic meter $= 1000$ liters.) How many more minutes after the first $20$ minutes does it take to fill the tank?`,
        options: [r`$60$`, r`$20$`, r`$80$`, r`$40$`],
        correctAnswer: 3,
        explanation: r`The tank holds $9$ cubic meters, or $9000$ liters, so the whole fill takes $9000 \div 150 = 60$ minutes and $60 - 20 = 40$ remain. The value $60$ is the whole fill time. The value $20$ is the time already passed, and $80$ adds the $20$ minutes when it should subtract.`,
      },
      {
        question: r`A full tank holds $480$ gallons. It drains at a constant $12$ gallons per minute. How many more minutes after the first $10$ minutes does it take for the tank to empty?`,
        options: [r`$30$`, r`$40$`, r`$360$`, r`$50$`],
        correctAnswer: 0,
        explanation: r`The first $10$ minutes drain $120$ gallons, leaving $360$, and $360 \div 12 = 30$ minutes. The value $40$ is the whole draining time. The value $360$ is the number of gallons left, not a time, and $50$ adds the $10$ minutes when it should subtract.`,
      },
      {
        question: r`A tank that holds $1000$ liters already contains $250$ liters when a pump starts adding $25$ liters per minute. How many more minutes after the pump's first $10$ minutes does it take to fill the tank?`,
        options: [r`$30$`, r`$20$`, r`$40$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`At the start $750$ liters are needed; the first $10$ minutes add $250$, leaving $500$, and $500 \div 25 = 20$ minutes. The value $30$ is the pump's whole running time. The value $40$ is the time to fill the tank from empty, and $10$ is the time already passed.`,
      },
      {
        question: r`A pump fills an empty pool in exactly $5$ hours at a constant $600$ liters per hour. How many liters must still be added after the first $2$ hours?`,
        options: [r`$1800$`, r`$3000$`, r`$1200$`, r`$2400$`],
        correctAnswer: 0,
        explanation: r`Three hours remain, so $3 \times 600 = 1800$ liters must still be added. The value $3000$ is the pool's whole capacity. The value $1200$ is what went in during the first $2$ hours, and $2400$ subtracts only one hour.`,
      },
      {
        question: r`An empty tank holds $1200$ liters. A pump adds $10$ liters per minute for the first $30$ minutes and then $20$ liters per minute until the tank is full. How many more minutes after the first $30$ minutes does it take to fill the tank?`,
        options: [r`$45$`, r`$90$`, r`$60$`, r`$75$`],
        correctAnswer: 0,
        explanation: r`The first $30$ minutes add $300$ liters, leaving $900$, and $900 \div 20 = 45$ minutes. The value $90$ keeps the old rate of $10$. The value $60$ divides the whole capacity by the new rate, and $75$ is the whole fill time, $30 + 45$.`,
      },
    ],
  },
  [r`Count the faces, round up: paint is sold only in whole cans and the question asks for the least cost. What are the two steps that lose points?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A solid cube with edges of $5$ feet sits on the ground. Every face except the bottom is to be stained. A quart of stain covers $20$ square feet, and stain is sold only in whole quarts. What is the least number of quarts needed?`,
        options: [r`$7$`, r`$6$`, r`$8$`, r`$5$`],
        correctAnswer: 0,
        explanation: r`Five faces show: $5 \times 25 = 125$ square feet, and $125 \div 20 = 6.25$, so $7$ quarts are needed. The value $6$ rounds down and leaves the job short. The value $8$ counts all six faces, and $5$ counts only the four sides.`,
      },
      {
        question: r`A rectangular pool is $10$ meters long, $5$ meters wide and $2$ meters deep. Its floor and four walls are to be tiled. A box of tile covers $8$ square meters, and tile is sold only in whole boxes. What is the least number of boxes needed?`,
        options: [r`$13$`, r`$20$`, r`$14$`, r`$8$`],
        correctAnswer: 2,
        explanation: r`The floor is $50$ and the walls are $2(10 \cdot 2) + 2(5 \cdot 2) = 60$, a total of $110$ square meters; $110 \div 8 = 13.75$, so $14$ boxes are needed. The value $13$ rounds down. The value $20$ adds a top face the pool does not have, and $8$ covers the walls only.`,
      },
      {
        question: r`The curved wall of a cylindrical silo of radius $3$ meters and height $5$ meters is to be painted; the roof and floor are not. A drum of paint covers $25$ square meters, and drums are sold only whole. What is the least number of drums needed?`,
        options: [r`$4$`, r`$3$`, r`$5$`, r`$7$`],
        correctAnswer: 0,
        explanation: r`The wall's area is $2\pi(3)(5) = 30\pi \approx 94.2$ square meters, and $94.2 \div 25 \approx 3.8$, so $4$ drums are needed. The value $3$ rounds down. The value $5$ adds the roof, $39\pi \approx 122.5$, and $7$ adds both circles, $48\pi \approx 150.8$.`,
      },
      {
        question: r`A closed gift box measures $2$ feet by $3$ feet by $4$ feet, and its entire outside is to be covered with paper. Paper is sold only in whole sheets of $10$ square feet that cost $3$ dollars each. Ignoring overlap, what is the least the paper can cost, in dollars?`,
        options: [r`$15$`, r`$15.60$`, r`$9$`, r`$18$`],
        correctAnswer: 3,
        explanation: r`The surface area is $2(6 + 8 + 12) = 52$ square feet, and $52 \div 10 = 5.2$, so $6$ sheets cost $18$ dollars. The value $15$ rounds down to $5$ sheets. The value $15.60$ prices a fraction of a sheet, and $9$ counts each pair of faces only once.`,
      },
      {
        question: r`Two solid cubes with edges of $2$ meters are glued together face to face to make a block, and every exposed face of the block, including the bottom, is to be sealed. A liter of sealant covers $9$ square meters, and sealant is sold only in whole liters. What is the least number of liters needed?`,
        options: [r`$4$`, r`$5$`, r`$6$`, r`$10$`],
        correctAnswer: 1,
        explanation: r`The two glued faces are hidden, so $10$ faces of $4$ square meters show: $40 \div 9 \approx 4.4$, so $5$ liters are needed. The value $4$ rounds down. The value $6$ counts all $12$ faces, including the hidden joint, and $10$ is the number of exposed faces.`,
      },
      {
        question: r`The inside of a planter box measures $2$ meters by $1$ meter by $0.5$ meter. Soil is sold only in whole bags of $30$ liters. ($1$ cubic meter $= 1000$ liters.) What is the least number of bags needed to fill the planter?`,
        options: [r`$33$`, r`$30$`, r`$40$`, r`$34$`],
        correctAnswer: 3,
        explanation: r`The planter holds $1$ cubic meter, or $1000$ liters, and $1000 \div 30 \approx 33.3$, so $34$ bags are needed. The value $33$ rounds down and leaves the planter short. The value $30$ is the bag size, and $40$ divides by $25$ in place of $30$.`,
      },
    ],
  },
  [r`A pyramid has a square base of edge $18$ and a height of $12$. What length is the height of each triangular face?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A pyramid has a square base with edges of $16$ cm and a height of $15$ cm. What is the height, in centimeters, of each triangular face, measured along the face from the top to the middle of a base edge?`,
        options: [r`$15$`, r`$17$`, r`$\sqrt{481}$`, r`$23$`],
        correctAnswer: 1,
        explanation: r`The legs are the height $15$ and half the base edge, $8$: $\sqrt{15^{2} + 8^{2}} = 17$. The value $15$ is the pyramid's height, not the height of a face. The value $\sqrt{481}$ uses the full edge $16$ as a leg, and $23$ adds the two legs.`,
      },
      {
        question: r`A pyramid has a square base with edges of $24$ inches and a height of $5$ inches. What is the area, in square inches, of one of its triangular faces?`,
        options: [r`$60$`, r`$312$`, r`$156$`, r`$624$`],
        correctAnswer: 2,
        explanation: r`The slant height is $\sqrt{5^{2} + 12^{2}} = 13$, so one face has area $\frac{1}{2}(24)(13) = 156$. The value $60$ uses the pyramid's height $5$ as the height of the face. The value $312$ leaves out the $\frac{1}{2}$, and $624$ is the total for all four faces.`,
      },
      {
        question: r`Each triangular face of a pyramid with a square base has a height of $10$ meters, measured along the face from the top to the middle of a base edge. Each base edge is $12$ meters. What is the height of the pyramid, in meters?`,
        options: [r`$10$`, r`$4$`, r`$8$`, r`$\sqrt{136}$`],
        correctAnswer: 2,
        explanation: r`The slant height $10$ is the hypotenuse and half the base edge, $6$, is a leg: $\sqrt{10^{2} - 6^{2}} = 8$. The value $10$ treats the slant height as the pyramid's height. The value $4$ subtracts $6$ from $10$, and $\sqrt{136}$ adds the squares when it should subtract.`,
      },
      {
        question: r`The roof of a pavilion is a pyramid with a square base. Each base edge is $30$ feet and the roof is $8$ feet high. Shingles cost $2$ dollars per square foot. What is the cost, in dollars, of shingling the four triangular faces?`,
        options: [r`$2040$`, r`$960$`, r`$4080$`, r`$3840$`],
        correctAnswer: 0,
        explanation: r`The slant height is $\sqrt{8^{2} + 15^{2}} = 17$, so the faces have area $4 \times \frac{1}{2}(30)(17) = 1020$ square feet, costing $2040$ dollars. The value $960$ uses the height $8$ as the slant height. The value $4080$ leaves out the $\frac{1}{2}$, and $3840$ also covers the square base.`,
      },
      {
        question: r`A solid pyramid has a square base with edges of $12$ cm and a height of $8$ cm. What is its total surface area, including the base, in square centimeters?`,
        options: [r`$240$`, r`$384$`, r`$336$`, r`$624$`],
        correctAnswer: 1,
        explanation: r`The slant height is $\sqrt{8^{2} + 6^{2}} = 10$, so the four faces have area $4 \times \frac{1}{2}(12)(10) = 240$, and adding the base gives $240 + 144 = 384$. The value $240$ leaves out the base. The value $336$ uses the height $8$ in the faces, and $624$ leaves out the $\frac{1}{2}$.`,
      },
      {
        question: r`A tent is a pyramid with a square base. Each base edge is $20$ feet and the tent is $24$ feet high. How many square feet of fabric make up its four triangular faces?`,
        options: [r`$960$`, r`$2080$`, r`$1440$`, r`$1040$`],
        correctAnswer: 3,
        explanation: r`The slant height is $\sqrt{24^{2} + 10^{2}} = 26$, so the four faces have area $4 \times \frac{1}{2}(20)(26) = 1040$. The value $960$ uses the tent's height $24$ as the height of each face. The value $2080$ leaves out the $\frac{1}{2}$, and $1440$ adds the square floor.`,
      },
    ],
  },
  [r`The space diagonal: what is the longest rod that fits inside a box that is $l$ by $w$ by $h$?`]: {
    kind: 'calc',
    more: [
      {
        question: r`A cube has edges of $4$ cm. What is the length, in centimeters, of the longest straight needle that fits inside it?`,
        options: [r`$4\sqrt{2}$`, r`$12$`, r`$4\sqrt{3}$`, r`$8$`],
        correctAnswer: 2,
        explanation: r`For a cube the space diagonal is $e\sqrt{3}$, here $\sqrt{16 + 16 + 16} = 4\sqrt{3}$. The value $4\sqrt{2}$ is only the diagonal of one face. The value $12$ adds the three edges, and $8$ adds two of them.`,
      },
      {
        question: r`The longest straight rod that fits inside a cube-shaped box is $6\sqrt{3}$ inches long. What is the volume of the box, in cubic inches?`,
        options: [r`$36$`, r`$108$`, r`$72$`, r`$216$`],
        correctAnswer: 3,
        explanation: r`A cube's space diagonal is $e\sqrt{3}$, so $e = 6$ and the volume is $6^{3} = 216$. The value $36$ is the area of one face. The value $108$ is $(6\sqrt{3})^{2}$, the square of the diagonal, and $72$ is twice the area of a face.`,
      },
      {
        question: r`A drawer measures $1$ foot by $4$ feet by $8$ feet inside. What is the length, in feet, of the longest straight pole that fits inside it?`,
        options: [r`$13$`, r`$8$`, r`$\sqrt{80}$`, r`$9$`],
        correctAnswer: 3,
        explanation: r`The space diagonal is $\sqrt{1 + 16 + 64} = \sqrt{81} = 9$. The value $13$ adds the three edges. The value $8$ is the longest edge, and $\sqrt{80}$ is the diagonal of the $4$-by-$8$ face, which leaves out the third dimension.`,
      },
      {
        question: r`A closed crate has a base that measures $6$ feet by $8$ feet. The longest straight pipe that fits inside the crate is $26$ feet long. What is the height of the crate, in feet?`,
        options: [r`$16$`, r`$12$`, r`$\sqrt{776}$`, r`$24$`],
        correctAnswer: 3,
        explanation: r`From $6^{2} + 8^{2} + h^{2} = 26^{2}$, $h^{2} = 676 - 100 = 576$ and $h = 24$. The value $16$ subtracts the base diagonal $10$ from $26$. The value $12$ subtracts $6$ and $8$ from $26$, and $\sqrt{776}$ adds the squares when it should subtract.`,
      },
      {
        question: r`A trunk measures $8$ inches by $9$ inches by $12$ inches inside. What is the length, in inches, of the longest straight rod that fits inside it?`,
        options: [r`$15$`, r`$29$`, r`$17$`, r`$12$`],
        correctAnswer: 2,
        explanation: r`The space diagonal is $\sqrt{64 + 81 + 144} = \sqrt{289} = 17$. The value $15$ is the diagonal of the $9$-by-$12$ face, which leaves out the third dimension. The value $29$ adds the three edges, and $12$ is the longest edge.`,
      },
      {
        question: r`The longest straight rod that fits inside a cube is $10\sqrt{3}$ cm long. What is the total surface area of the cube, in square centimeters?`,
        options: [r`$1000$`, r`$600$`, r`$900$`, r`$400$`],
        correctAnswer: 1,
        explanation: r`A cube's space diagonal is $e\sqrt{3}$, so $e = 10$ and the surface area is $6(10)^{2} = 600$. The value $1000$ is the volume. The value $900$ treats $10\sqrt{3}$ as a face diagonal, which gives $e^{2} = 150$, and $400$ counts only four faces.`,
      },
    ],
  },
}
