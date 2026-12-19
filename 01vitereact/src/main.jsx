import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

function MyApp() {
    return (
        <div>
            <h1>Custom App |  chai</h1>
            </div>
    )
}

// const reactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     Children: 'Click me to visit Google'
// }

// const anotherElement = (
//     <a href="https://google.com" target="_blank">Visit Google</a>
// )

const anotheruser = "Chai aur Coffee"

const reactElement = React.createElement(
    'a',
    {href: 'https://google.com', target: '_blank'},
    'Click me to visit Google',
    anotheruser
)

ReactDOM.createRoot(document.getElementById('root')).render(
    reactElement
)