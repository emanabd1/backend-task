🚀 Express.js MVC Backend ServerA structured backend application built with Node.js and Express.js. This project demonstrates the Model-View-Controller (MVC) design pattern, separating routing logic from request handling.


📁 Project StructureThe repository is organized as follows:app.js: Main entry point; initializes Express and connects middleware.routes/:pageRoutes.js: Defines all API endpoints and HTTP methods.controllers/:pageController.js: Contains the logic for processing requests and sending JSON responses.package.json: Lists dependencies (express) and project metadata.


🛠️ Requirements & Features Met[x] MVC Pattern: Clear separation between routes and controllers.[x] JSON Responses: Every endpoint returns data in structured JSON format.[x] Dynamic Data: The /greet endpoint provides real-time server timestamps.[x] POST Handling: The /data endpoint accepts and echoes back JSON body data.[x] Static Routes: Includes functional /about and /contact paths.

📍 API EndpointsMethodEndpointDescriptionGET/Returns a welcome message.GET/aboutReturns project/about information.GET/contactReturns developer contact details.GET/greetDynamic: Returns a greeting with the current server time.POST/dataInput: Accepts JSON and returns the received object.


🚀 Local SetupClone & Install:Bashnpm install
Start the Server:Bashnode app.js
Verify:Visit http://localhost:3000/greet in your browser to see the dynamic clock in action.
