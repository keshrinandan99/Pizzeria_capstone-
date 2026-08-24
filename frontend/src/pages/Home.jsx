import PizzeriaLogo from '../assets/PizzeriaLogo.png'
import ingredientsImage from '../assets/ingredients.jpg'
function Home() {
  return (
  <main className="min-h-screen w-full bg-gray-50">
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <section className="border-b border-gray-200 pb-10 text-center sm:pb-12">
        <img
          src={PizzeriaLogo}
          alt="Pizzeria logo"
          className="mx-auto mb-4 h-20 w-24 object-contain"
        />
        <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
          Our Story
        </h1>
        <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-amber-400" />
        <div className="mx-auto mt-7 max-w-3xl text-left">
          <p className="mb-4 text-sm leading-7 text-gray-700 sm:text-base">
            We believe in good. We launched Fresh Pan Pizza Best Excuse Awards on
            our Facebook fan page. Fans were given situations where they had to
            come up with wacky and fun excuses. The person with the best excuse won
            the Best Excuse Badge and won Pizzeria's vouchers. Their enthusiastic
            response proved that Pizzeria's Fresh Pan Pizza is the Tastiest Pan
            Pizza. Ever!
          </p>
          <p className="mb-4 text-sm leading-7 text-gray-700 sm:text-base">
            Ever since we launched the Tastiest Pan Pizza, ever, people have not
            been able to resist the softest, cheesiest, crunchiest, butteriest
            Pizzeria Fresh Pan Pizza. They have been leaving the stage in the middle
            of a performance and even finding excuses to be disqualified in a
            football match.
          </p>
          <p className="text-sm leading-7 text-gray-700 sm:text-base">
            Launched Fresh Pan Pizza Best Excuse Awards on our Facebook fan page.
            Fans were given situations where they had to come up with wacky and fun
            excuses. The person with the best excuse won the Best Excuse Badge and
            won Pizzeria's vouchers. Their enthusiastic response proved that
            Pizzeria's Fresh Pan Pizza is the Tastiest Pan Pizza. Ever!
          </p>
        </div>
      </section>

      <div className="divide-y divide-gray-200">
        <section className="grid items-center gap-8 py-10 md:grid-cols-12 md:gap-12">
          <img
            className="aspect-[4/3] w-full rounded-md border border-gray-200 object-cover md:col-span-5"
            src={ingredientsImage}
            alt="Pizza ingredients"
          />
          <div className="md:col-span-7">
            <h2 className="mb-2 text-xl font-semibold text-gray-900">Ingredients</h2>
            <p className="text-sm leading-7 text-gray-700 sm:text-base">
              We're ruthless about goodness. We have no qualms about tearing up a
              day-old lettuce leaf (straight from the farm), or steaming a baby
              (carrot). Cut. Cut. Chop. Chop. Steam. Steam. Stir Stir. While they're
              still young and fresh - that's our motto. It makes the kitchen a
              better place.
            </p>
          </div>
        </section>

        <section className="grid items-center gap-8 py-10 md:grid-cols-12 md:gap-12">
          <div className="order-2 md:order-1 md:col-span-7">
            <h2 className="mb-2 text-xl font-semibold text-gray-900">Our Chef</h2>
            <p className="text-sm leading-7 text-gray-700 sm:text-base">
              They make sauces sing and salads dance. They create magic with skill,
              knowledge, passion, and stirring spoons (among other things). They
              make goodness so good, it doesn't know what to do with itself. We do
              though. We send it to you.
            </p>
          </div>
          <img
            className="order-1 aspect-[4/3] w-full rounded-md border border-gray-200 object-cover md:order-2 md:col-span-5"
            src="https://image.shutterstock.com/image-photo/happy-chef-600w-437116033.jpg"
            alt="Our chef"
          />
        </section>

        <section className="grid items-center gap-8 py-10 md:grid-cols-12 md:gap-12">
          <img
            className="aspect-[4/3] w-full rounded-md border border-gray-200 object-cover md:col-span-5"
            src="https://image.shutterstock.com/image-photo/vintage-analog-kitchen-countdown-timer-260nw-669255388.jpg"
            alt="45 minute delivery"
          />
          <div className="md:col-span-7">
            <h2 className="text-xl font-semibold text-gray-900">45 min Delivery</h2>
          </div>
        </section>
      </div>
    </div>
  </main>
  )
}

export default Home