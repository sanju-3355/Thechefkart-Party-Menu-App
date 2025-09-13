# Interactive Party Menu Selection App

Build a Party Menu Selection App using ReactJS. The app allows users to select dishes for their party from a categorized menu. 

> Demo 
> Link : https://chaithu-party-menu-selection.netlify.app/

### Usage 

``` 
git clone <github repository link>  //to clone the github repository
npm install                         //to install all the dependencies required to run the application
npm start                           //to start the application
```  

## Development
## Tech Stack
**Frontend** - React JS (React Router, CSS or CSS frameworks, Git, and GitHub for hosting the repository.)

## Functional Requirements
**1. Menu Categories**
- Four meal types must be displayed as selectable tabs:
   - Starter
   - Main Course
   - Dessert
   - Sides
- Tapping a tab should show dishes related to that category.

**2. Dish List**

- Each dish card should display:
   - Dish Name
   - Short Description
   - Image
   - Button to Add/Remove the dish
   - A link/button labeled "Ingredient" to view ingredients
- Added dishes must be visually marked and included in the selected count.

**3. Search Functionality**

- A search bar must be available at the top.
- Should filter dishes based on dish name (case-insensitive).
- Search must apply only within the selected meal category.

**4. Veg / Non-Veg Filter**
- Two toggle filters: Veg and Non-Veg.
- Must filter dishes based on the selected type.
- Filtered results must update the dish list immediately.

**5. Dish Selection Summary**
- Show the count of selected dishes in each category tab.
- Also show a total selected dish count at the bottom.
- Display a Continue button (no navigation needed after that).

**6. Ingredient Detail Screen**
- Clicking "Ingredient" on a dish should navigate to a new screen.
- Must display:
   - Dish name and a short description
   - Ingredient list with quantities (mock data)
- UI should be clean and match the mock design where possible.

### Tech Constraints

- Must use functional components and React Hooks.
- No need for data persistence or local storage.
- Use mock JSON data for dish and ingredient listings.
- Navigation should be implemented using React Navigation.

## Guidelines

* Followed Github Guidelines
  * Made the commits often and made sure the commit messages are concise and specific
  * Included a README file for explaining the project setup, usage instructions, and any additional information
* Followed Clean Code Guidelines
* The repo is well-organized and easy to navigate 
  * Followed the [create-react-app] folder structure
* The Application handled all the errors