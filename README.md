# UDG Builder Unshield

*From the author of* [Universal Data Grid](https://appexchange.salesforce.com/appxListingDetail?listingId=e35860e0-9d5d-40a8-ac6b-4cf8d5d17b66)

Removes the invisible overlay in App Builder and Experience Builder that only lets you drag components around, so you can interact with your components on the canvas. It is on by default; turn it off in the component's properties to get the normal drag-only behavior back.

Tested on app, home and record pages and in Experience Cloud, with Lightning Web Security both on and off.
Demo video: [https://www.youtube.com/watch?v=f1Y_rRvppAg](https://www.youtube.com/watch?v=f1Y_rRvppAg)

## Install

- [Install in a sandbox](https://test.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000huJt)
- [Install in production or a developer org](https://login.salesforce.com/packaging/installPackage.apexp?p0=04tg8000000huJt)

## Disclaimer

This is an unmanaged component, MIT licensed. It relies on undocumented editor behavior that Salesforce could change in any release. Use at your own risk. With the overlay removed, components on the canvas are fully live, so buttons that save, update or delete records will do so against real data. It is not included in the Universal Data Grid managed package because it reaches outside its own component to change page styling.
