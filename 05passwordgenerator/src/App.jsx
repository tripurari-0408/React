import { useCallback, useRef, useState } from 'react'

function generatePassword(length, numberAllowed, charAllowed) {
  let pass = ""
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
  if (numberAllowed) str += "0123456789"
  if (charAllowed) str += "!@#$%^&*(){}[]:;,.<>/?"

  for (let i = 0; i < length; i++) {
    const randomValues = new Uint32Array(1)
    crypto.getRandomValues(randomValues)
    pass += str.charAt(randomValues[0] % str.length)
  }

  return pass
}

function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState(() =>
    generatePassword(8, false, false)
  )

  const passwordRef = useRef(null)

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectionRange(0, password.length)
    window.navigator.clipboard.writeText(password)
  }, [password])

  return (
    <>
      <h1 className='text-white text-center my-3' >Password Generator</h1>
      <div className="w-full max-w-md mx-auto shadow-md rounded-lg px 4 my-8 text color-orange-500 bg-gray-700 ">
        <div className="flex shadow rounded-lg overflow-hidden mb-4">
          <input
            type="text"
            value={password}
            className='outline-none w-full py-1 px-3'
            placeholder='password '
            readOnly
            ref={passwordRef}
          />
          <button
          onClick={copyPasswordToClipboard}
          className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>Copy</button>

        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input
              type="range"
              min={8}
              max={100}
              value={length}
              className='curser-pointer'
              onChange={(e) => {
                const newLength = Number(e.target.value)
                setLength(newLength)
                setPassword(generatePassword(newLength, numberAllowed, charAllowed))
              }}
            />
            <label>Length: {length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
              checked={numberAllowed}
              id="numberInput"
              onChange={() => {
                const newNumberAllowed = !numberAllowed
                setNumberAllowed(newNumberAllowed)
                setPassword(generatePassword(length, newNumberAllowed, charAllowed))
              }
              }
            />
            <label htmlFor='numberInput'>Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox"
              checked={charAllowed}
              id="charInput"
              onChange={() => {
                const newCharAllowed = !charAllowed
                setCharAllowed(newCharAllowed)
                setPassword(generatePassword(length, numberAllowed, newCharAllowed))
              }
              }
            />
            <label htmlFor='charInput'>Characters</label>

          </div>
        </div>
      </div>


    </>
  )
}

export default App
