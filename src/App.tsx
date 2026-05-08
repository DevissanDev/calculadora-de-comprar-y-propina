import MenuItem from "./components/MenuItem"
import OrderContents from "./components/OrderContents"
import OrderTotals from "./components/OrderTotals"
import TipPercentageForm from "./components/TipPercentageForm"
import { menuItems } from "./data/db"
import useOrder from "./hooks/useOrder"

function App() {

  const { order, tip, setTip, people, setPeople, addItem, removeItem, placeOrder } = useOrder()

  return (
    <div className="min-h-screen px-4 py-10">
        <header className="max-w-6xl mx-auto app-shell px-6 py-10 md:px-10 md:py-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="uppercase tracking-[0.25em] text-sm text-slate-400">Mesa Lista</p>
              <h1 className="text-5xl md:text-6xl">Calculadora de Propinas</h1>
              <p className="text-slate-400 mt-2 max-w-xl">Organiza el consumo, divide la cuenta y guarda tu ultima orden automaticamente.</p>
            </div>
            <div className="app-panel px-5 py-4">
              <p className="text-sm text-slate-400">Propina actual</p>
              <p className="text-3xl font-bold text-orange-400">{Math.round(tip * 100)}%</p>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <section className='app-panel p-6 md:p-8'>
            <div className="flex items-center justify-between">
              <h2 className='text-4xl'>Menu</h2>
              <span className="text-sm text-slate-400">{menuItems.length} opciones</span>
            </div>

            <div className='mt-8 space-y-3'>
              {menuItems.map(item => (
                <MenuItem 
                  key={item.id}
                  item={item}
                  addItem={addItem}
                />
              ))}
            </div>
          </section>

          <section className="app-panel p-6 md:p-8 space-y-10">
            {order.length ? (
              <>
                  <OrderContents
                    order={order}
                    removeItem={removeItem}
                  />
                  <TipPercentageForm 
                    setTip={setTip}
                    tip={tip}
                  />
                  <OrderTotals 
                    order={order}
                    tip={tip}
                    people={people}
                    setPeople={setPeople}
                    placeOrder={placeOrder}
                  />
              </>
            ) : (
              <div className="text-center space-y-2">
                <p className="text-xl">La orden esta vacia</p>
                <p className="text-slate-400">Empieza eligiendo un platillo del menu.</p>
              </div>
            )}
          </section>
        </main>

    </div>
  )
}

export default App
