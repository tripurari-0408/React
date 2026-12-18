function customRender(reactElement, mainmainContainer){

    
    // const domElement = document.createElement(reactElement.type)
    // domElement.innerHTLM = reactElement.Children
    // domElement.setAttribute('href', reactElement.props.href)
    // domElement.setAttribute('target', reactElement.props.target)

    // mainContainer.appendChild(domElement)
    
    const domElement = document.createElement(reactElement.type)
    domElement.innerHTML = reactElement.Children
    for (const prop in reactElement.props ) {    
        if (prop === 'Children') continue;
        domElement.setAttribute(prop, reactElement.props[prop])
    }
    container.appendChild(domElement)
}



const mainmainContainer = document.querySelector("#root")

customRender(reactElement, mainmainContainer) 