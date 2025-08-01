import { getEmployees, getOrders } from "./database.js"

const employees = getEmployees()
const orders = getOrders()

export const Employees = () => {
    let html = "<ul>"

    for (const employee of employees) {
        html += `<li data-type="employee" data-id="${employee.id}">${employee.name}</li>`
    }

    html += "</ul>"

    return html
}

document.addEventListener("click", (clickEvent) => {
    const itemClicked = clickEvent.target;
    const employeeId = parseInt(itemClicked.dataset.id)

    if (itemClicked.dataset.type === "employee") {
        for (const employee of employees) {
            if (employeeId === employee.id) {
                let orderAmount = 0
                for (const order of orders) {
                    if (order.employeeId === employeeId) {
                        orderAmount++
                    }
                }
                window.alert(`${employee.name} sold ${orderAmount} products`)
            }
        }
    }

})

