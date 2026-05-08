import { useCallback } from "react"
import { OrderItem } from "../types"
import { formatCurrency } from "../helpers"

type OrderTotalsProps = {
    order: OrderItem[],
    tip: number,
    people: number,
    setPeople: (value: number) => void,
    placeOrder: () => void
}

export default function OrderTotals({order, tip, people, setPeople, placeOrder} : OrderTotalsProps) {

    const subtotalAmount = useCallback(() => order.reduce( (total, item) => total + (item.quantity * item.price), 0 ) , [order])
    const tipAmount = useCallback(() => subtotalAmount() * tip, [tip, order])
    const totalAmount = useCallback(() => subtotalAmount() + tipAmount(), [tip, order])

    return (
        <>
            <div className="space-y-3">
                <h2 className="font-black text-2xl">Totales y Propina:</h2>
                <div className="flex items-center gap-3">
                    <label htmlFor="people" className="font-bold">Personas:</label>
                    <input
                        id="people"
                        type="number"
                        min={1}
                        className="w-24 border border-slate-700 bg-slate-900 text-slate-100 rounded px-2 py-1"
                        value={people}
                        onChange={(e) => setPeople(+e.target.value || 1)}
                    />
                </div>
                <p>Subtotal a pagar: {''}
                    <span className="font-bold">{ formatCurrency(subtotalAmount()) }</span>
                </p>
                <p>Propina: {''}
                    <span className="font-bold">{ formatCurrency(tipAmount()) }</span>
                </p>
                <p>Total a Pagar: {''}
                    <span className="font-bold">{ formatCurrency(totalAmount()) }</span>
                </p>
                <p>Total por Persona: {''}
                    <span className="font-bold">{ formatCurrency(totalAmount() / people) }</span>
                </p>
            </div>

            <button
                className="w-full bg-orange-500/90 p-3 uppercase text-slate-900 font-bold mt-10 disabled:opacity-10 hover:bg-orange-400 transition" 
                disabled={totalAmount() === 0}
                onClick={placeOrder}
            >
                Guardar Orden
            </button>
        </>
    )
}
