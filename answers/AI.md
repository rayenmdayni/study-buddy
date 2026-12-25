# ai session study buddy answers

## question 1
from `http://localhost:1234/v1/models` the loaded model id is
`ibm/granite-4-micro`

## question 2
the style property is `alignSelf`
- `styles.user` sets `alignSelf: 'flex-end'` so user bubbles stay on the right
- `styles.assistant` sets `alignSelf: 'flex-start'` so assistant bubbles stay on the left

## question 3
my laptop took about 52.5 seconds to answer the first question `What is a database index?` and replies after that are faster once the model is loaded in memory

## question 4
when the lm studio server is stopped the `fetch` call fails and rejects the promise without `try/catch` the user message appears in the list nothing replies no message explains why and an unhandled promise rejection happens in the console for the user the app looks stuck or broken

## question 5
in `send()`
- `try` runs the request with `await askModel(mode.prompt, history)` and adds the reply if it succeeds
- `catch` runs if something throws like when the server is off and shows the red error message instead of crashing
- `finally` always runs at the end whether `try` worked or failed and calls `setLoading(false)` so the loading spinner does not stay stuck

## question 6
with quiz me selected and the topic `SQL joins` the model asked
> Alright, let's start with a short question about SQL joins. What is the purpose of a JOIN operation in SQL?

## question 7
my custom mode is summarize
- instruction
  ```
  You are a study assistant. Summarize the student notes into clear bullet points, followed by 3 key takeaways to remember for an exam.
  ```
- tested with `HTTP 200, 404, and 500 status codes`
  > * HTTP 200: Indicates a successful request
  > * HTTP 404: Signifies that the requested resource is not found
  > * HTTP 500: Represents an internal server error
  >
  > Key Takeaways:
  > 1. HTTP status codes are used to communicate the outcome of a client's request to a server.
  > 2. 200 status code means the request was successful, 404 indicates the resource is missing, and 500 indicates an internal server error.
  > 3. Understanding these status codes helps in troubleshooting and debugging web applications.
