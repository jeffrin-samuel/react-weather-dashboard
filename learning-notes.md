# ============================================================

# WEATHER WIDGET — ARCHITECTURE & COMPONENT DESIGN

# ============================================================

## APP COMPONENT TREE

---

```text
             App
              ↓
         WeatherApp          ← holds the main state
         /         \
   SearchBox      InfoBox    ← two child components
```

---

## WHY THIS ARCHITECTURE? (Lifting State Up)

---

→ SearchBox FETCHES data, InfoBox DISPLAYS data

→ Siblings CANNOT directly talk to each other in React

→ So state is lifted UP to common parent (WeatherApp)

→ WeatherApp passes updateWeather() as prop to SearchBox

→ SearchBox calls updateWeather() → updates parent state

→ WeatherApp passes updated weatherInfo as prop to InfoBox

```text
SearchBox FETCHES → WeatherApp STORES → InfoBox DISPLAYS
```

---

## FUNCTION CHAIN INSIDE SEARCHBOX

---

```text
handleSubmit()         ← async, try/catch, UI handler
    ↓ await

getCoordinates()       ← async, calls Geocoding API
    ↓ await                gets lat/lon of city

getWeatherInfo()       ← async, calls Weather API
                          returns resultObj
    ↓ return

back to getCoordinates()  ← returns weatherObj
    ↓ return

back to handleSubmit()    ← calls updateWeather(weatherObj)
                            updates WeatherApp state
                            InfoBox re-renders ✅
```

---

## 'AWAIT' KEYWORD UNWRAPS THE PROMISE

---

```js
// Promise returned — unusable as data

let weatherObj = getWeatherInfo();

// weatherObj = Promise{<pending>} ❌
```

---

```js
// await unwraps the Promise Object — actual returned data accessible

let weatherObj = await getWeatherInfo();

// weatherObj = { temp: 25, humidity: 80... } ✅
```

---

## RETURN CHAIN WORKS CORRECTLY

---

```text
getWeatherInfo()  → returns resultObj
        ↓

getCoordinates()  → awaits it → gets resultObj → returns weatherObj
        ↓

handleSubmit()    → awaits it → gets weatherObj → updateWeather()
                    → WeatherApp state (Parent State) updates indirectly
                    → InfoBox re-renders with new data
```

---

## useState WITH ASYNC DATA

---

```js
// useState is synchronous — runs instantly
// CAN'T await inside it

const [data, setData] = useState(
    await someAsyncFunc() // ❌ NOT POSSIBLE
);
```

---

```js
// ONLY way to initialize state with async data

useEffect(() => {

    let fetchData = async() => {

        let result = await someAsyncFunc(); // ✅

        setData(result);

    }

    fetchData();

}, []);
```

---

## THINKING CHAIN (Key Insight)

---

```text
async func returns Promise
      ↓

await unwraps Promise → gives actual data
      ↓

useState can't use await → synchronous only
      ↓

useEffect → correct way to load async data into state ✅
```


# ============================================================

# ASYNC/AWAIT + ERROR HANDLING — COMPLETE REFERENCE

# ============================================================

## CORE CONCEPT: ASYNC FUNCTION ALWAYS RETURNS A PROMISE

---

* A Promise is like a "sealed envelope" containing future result
* async function = takes time to complete (API calls, DB fetch, etc.)
* Normal function = completes instantly (math, string, array operations)

Example:

```js
let getWeatherInfo = async() => { ... }
```

→ always returns a Promise object, not a direct value

---

## WHY PARENT NEEDS TO BE ASYNC?

---

* Child async function returns a Promise (sealed envelope)
* Parent needs to OPEN that envelope to:

  1. Wait for child to fully complete
  2. Unwrap the Promise to get actual result
  3. Surface any errors so try/catch can catch them
* To open the envelope → use `await` keyword
* To use `await` → parent function MUST be async

Chain:

```text
async child → parent uses await → parent must be async
```

---

## THE TEAM OF 3 (always work together)

---

```text
async      → enables 'await' keyword in that function
await      → waits for completion + unwraps Promise
try/catch  → gracefully handles any errors that surface
```

---

## APPROACH 1: try/catch CLOSE TO SOURCE (Local Handling)

---

* Put try/catch directly inside the async child function
* Errors are handled RIGHT THERE locally
* No need to throw — caught and dealt with immediately
* Parent function never knows error occurred
* Good for: logging, silent retries, fallback values

```js
let getWeatherInfo = async(lat, lon) => {
    try {
        let response = await fetch(`...`);
        let jsonResponse = await response.json();
        return jsonResponse;
    } catch(err) {
        console.error(err); // handled locally ✅
        // no throw — parent never informed
    }
}
```

---

## APPROACH 2: try/catch IN PARENT (Bubble Up)

---

* Child functions just do their job — no try/catch
* Manually throw errors using:

```js
throw new Error("message")
```

* Error keeps bubbling UP through each parent
* Stops at FIRST parent that has a try/catch block
* Parent handles ALL errors from entire chain in ONE place
* Good for: showing error messages to user, UI updates

```js
let getWeatherInfo = async(lat, lon) => {
    let response = await fetch(`...`);

    if(!response.ok) {
        throw new Error("Weather fetch failed!");
    }
}
```

```js
let getCoordinates = async() => {
    let jsonResponse = await fetch(`...`);

    if(!jsonResponse.length) {
        throw new Error("City not found!");
    }

    await getWeatherInfo(lat, lon);
}
```

```js
let handleSubmit = async(event) => {
    try {
        await getCoordinates();
        setCity("");
    } catch(err) {
        console.error(err.message);
    }
}
```

Possible outputs:

```text
"City not found!"
OR
"Weather fetch failed!"
```

---

## WHY 'await' IS NEEDED WHEN CALLING ANOTHER ASYNC CHILD

---

When one async child calls another async child,
`await` is needed so errors can bubble up correctly.

```js
let getCoordinates = async() => {

    // WITHOUT await

    getWeatherInfo(lat, lon);

}
```

```text
fires and forgotten
getCoordinates doesn't wait
errors from getWeatherInfo?
getCoordinates never knows ❌

nothing bubbles up to handleSubmit
```

---

```js
let getCoordinates = async() => {

    // WITH await

    await getWeatherInfo(lat, lon);

}
```

```text
waits + opens Promise envelope
any error? bubbles up ✅
```

---

### EXCEPTION — if child has its OWN try/catch

* No await needed in parent call
* Errors already handled locally inside child
* Nothing to bubble up — just fire and forget

```js
let getWeatherInfo = async(lat, lon) => {
    try {
        ...
    } catch(err) {
        console.error(err);
    }
}
```

```js
let getCoordinates = async() => {
    getWeatherInfo(lat, lon);
}
```

No await needed ✅

---

## YOUR DOUBT: WHAT IF YOU MISSED AN IF CONDITION?

---

YES!

Even without manual throw — some errors auto bubble up.

### AUTO BUBBLES UP (no throw needed)

* Network failures (fetch fails due to no internet)
* `jsonResponse[0]` is undefined
* JSON parse errors (`response.json()` fails)

These are JavaScript runtime errors — auto thrown by JS engine ✅

### NEEDS MANUAL THROW

* Your own custom checks (empty array, wrong data shape)
* Business logic errors (city not found, invalid input)
* Anything JS engine won't automatically catch ✅

So even if you miss an if condition,
runtime errors still bubble up to parent catch block automatically.

---

## THROW vs CONSOLE.ERROR

---

```js
console.error("msg")
```

```text
just prints
execution CONTINUES
parent never informed ❌
```

---

```js
throw new Error("msg")
```

```text
execution STOPS immediately
travels UP to nearest catch block
parent is informed ✅
```

---

## BUBBLE UP CHAIN

---

```text
Error thrown in getWeatherInfo
        ↑ no try/catch → keeps bubbling

getCoordinates
        ↑ no try/catch → keeps bubbling

handleSubmit
        ↓ HAS try/catch

CAUGHT HERE ✅
```

Rule:

```text
error keeps bubbling until it finds a try/catch

if NO try/catch anywhere
→ app crashes ❌
```

---

## ARCHITECTURE FOR THIS WEATHER APP (React Best Practice)

---

```text
getWeatherInfo()
    → async
    → just fetches data
    → throws if error

getCoordinates()
    → async
    → just fetches data
    → throws if error
    → also calls getWeatherInfo()

handleSubmit()
    → async
    → ONE try/catch handles everything
    → closest to UI
    → shows errors to user
    → parent error handler
```

### Why handleSubmit() is the best place for try/catch

* It controls the UI (showing errors, clearing inputs)
* Child functions should only fetch data, not handle UI
* ONE catch block covers entire chain — clean & maintainable
* Follows React pattern: keep UI logic in event handlers

---

## WHEN TO USE WHICH APPROACH?

---

### Local try/catch (Approach 1)

* Error is only relevant to that function
* Silent background operations
* Don't need to inform user

### Parent try/catch (Approach 2) ← USED IN THIS APP

* Need to show error to user
* Multiple async functions in a chain
* UI needs to respond to errors
* Cleaner, less repetitive code

# ============================================================

# END OF REFERENCE

# ============================================================

