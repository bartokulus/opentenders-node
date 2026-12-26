# OpenTenders node client and tender board

[Deploy on Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fbartokulus%2Fopentenders-node&env=OPENTENDERS_API_KEY&envLink=https%3A%2F%2Fopentendersapi.com%2Fsignin)

[Get a free key](https://opentendersapi.com/signin?via=github). Set OPENTENDERS_API_KEY on the server only. The demo caches a fixed search for an hour. Protect your deployment against excessive traffic and verify dates with each buyer.

    npm install git+https://github.com/bartokulus/opentenders-node.git#v1.0.0

```
import { OpenTenders } from "opentenders-api-client"
console.log(await new OpenTenders().get("tenders", {country:"GB"}))
```

[API docs](https://opentendersapi.com/docs)
