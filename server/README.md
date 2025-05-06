# 🍔 Burger Shop Website - Backend Documentation

This is the backend documentation for the Burger Shop Website. This guide is intended to help developers understand, use, and maintain the backend API.

---

## 📦 Getting Started

### Prerequisites
- Node.js (v22.14.0+ recommended)
- npm (11.1.0+ recommended)
- MySQL (8.0.36+ recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/Lucasjbs/Burger-Shop-Website.git

```
### 2. Backend Setup

```bash
cd server
npm install
npm run build
npm run migration
npm run dev

```
- Starts the ExpressJS server

- Listens on default port http://localhost:8080/

## 🌐 Environment Configuration

You will need to create a .env file in the server directory with the following structure:

```
ADMIN_TOKEN=insert_env_admin_token

DB_HOST=insert_host
DB_USER=insert_user
DB_PASSWORD=insert_password
DB_NAME=insert_name
DB_PORT=insert_port
```

## 📁 Root Folder Layout

```
server
├── build           # Output folder from TypeScript compilation (created by npm run build)
├── migrations      # Seeding logic for MySQL
├── node_modules    # Installed npm dependencies (created by npm install)
├── scripts         # Auxiliary scripts (e.g., migrations, seeding)
├── src             # Main application source code
├── .env            # Environment variables
├── .gitignore      # Files and folders ignored by Git
├── package-lock.json
├── package.json    # Project metadata and scripts
└── tsconfig.json   # TypeScript compiler configuration

```

---

## 🔎 Source Folder Structure

This backend uses a Controller ➡ Service ➡ DAO layered architecture, as such, the data flow typically follows this order:

index.ts ➡ router ➡ controller ➡ service ➡ dao

```
server
├── controller   # Handle incoming requests and return responses
├── dao          # Perform direct database interactions (CRUD)
├── middleware   # Middleware logic (e.g., validations, auth)
├── model        # TypeScript interfaces and type definitions
├── router       # Define application routes and link controllers
├── service      # Handle business logic and data transformation
├── utils        # Utility modules (e.g., MySQL DB connection helper)
└── index.ts     # Application entry point

```

---

## 🔀 How to handle the API Routes?

Below is a summary of the main API routes, their methods, purposes, and expected behaviors:

| Route                                               | Method    | Description                                 |
|-----------------------------------------------------|-----------|---------------------------------------------|
| http://localhost:8080/api/burgers                   | GET       | Return a list with all burgers              |
| http://localhost:8080/api/burgers/:id               | GET       | Returns one burger by its ID                |
| http://localhost:8080/api/burgers/by-ids            | POST      | Returns a list burgers with the specified IDs |
| http://localhost:8080/api/burgers/create-burger     | POST      | Create a new burger and insert it in the database |
| http://localhost:8080/api/ingredients/:id           | GET       | Returns one ingredient by its ID            |
| http://localhost:8080/api/ingredients/by-ids        | POST      | Returns a list ingredients with the specified IDs |
| http://localhost:8080/api/ingredients/create-ingredient | POST  | Create a new ingredient and insert it in the database |
| http://localhost:8080/api/checkout/get-by-token     | GET       | Return an Order throught the User Token     |
| http://localhost:8080/api/checkout/save-order       | POST      | Create a new Order and insert it in the database |


- http://localhost:8080/api/burgers:

Requirements: none

Return:

```
[
    {
        "id": 1,
        "name": "Classic Cheeseburger",
        "price": 3.29,
        "category": "classics",
        "description": "A classic beef burger with cheese.",
        "image_url": "classic_cheeseburger.jpg",
        "ingredients": [
            1,
            2,
            3,
            4,
            5
        ]
    },
    {
        "id": 2,
        "name": "Classic Hamburger",
        "price": 2.99,
        "category": "classics",
        "description": "A classic beef burger.",
        "image_url": "classic_hamburger.jpg",
        "ingredients": [
            1,
            2,
            3,
            4
        ]
    }
]

```

- http://localhost:8080/api/burgers/:id:

Requirements: Insert the ID in the route. Ex: http://localhost:8080/api/burgers/2

Return:

```
{
    "id": 2,
    "name": "Classic Hamburger",
    "price": 2.99,
    "category": "classics",
    "description": "A classic beef burger.",
    "image_url": "classic_hamburger.jpg",
    "ingredients": [
        1,
        2,
        3,
        4
    ]
}

```

- http://localhost:8080/api/burgers/by-ids:

Requirements: Send an array with the requested IDs in the body of this request. Ex:

```
{
    "ids": [3, 5]
}

```

Return:

```
[
    {
        "id": 3,
        "name": "Bacon Cheeseburger",
        "price": 3.99,
        "category": "classics",
        "description": "A beef burger with cheese and bacon.",
        "image_url": "bacon_cheeseburger.jpg",
        "ingredients": [
            1,
            2,
            3,
            4,
            5,
            6
        ]
    },
    {
        "id": 5,
        "name": "Spicy Caribbean Burger",
        "price": 5.39,
        "category": "specials",
        "description": "A special zinger fillet burger with spice.",
        "image_url": "caribbean_burger.jpg",
        "ingredients": [
            2,
            3,
            4,
            7,
            9,
            10
        ]
    }
]

```


- http://localhost:8080/api/burgers/create-burger:

Requirements: Send a valid Payload to create a new burger in the body of this request. Ex:

```
{
    "name": "New Testburger",
    "price": 8.09,
    "category": "classics",
    "description": "A classic JSON test burger to insert in the database.",
    "image_url": "test_cheeseburger.jpg",
    "ingredients": [1, 2, 3, 5]
}

```

⚠️ This route also requires the Admin token in the Header:
x-admin-token: insert_env_admin_token

Return: none

- http://localhost:8080/api/ingredients/:id:

Requirements: Same as http://localhost:8080/api/burgers/:id

Return:

```
{
    "id": 6,
    "name": "Bacon",
    "price": 1.5
}

```

- http://localhost:8080/api/ingredients/by-ids:

Requirements: Same as http://localhost:8080/api/burgers/by-ids

Return:

```
[
    {
        "id": 3,
        "name": "Tomato",
        "price": 0.5
    },
    {
        "id": 5,
        "name": "Cheese",
        "price": 0.8
    }
]

```

- http://localhost:8080/api/ingredients/create-ingredient:

Requirements: Send a valid Payload to create a new ingredient in the body of this request. Ex:

```
{
    "name": "Pepperoni",
    "price": 2.6
}

```

⚠️ This route also requires the Admin token in the Header:
x-admin-token: insert_env_admin_token

Return: none

- http://localhost:8080/api/checkout/get-by-token:

Requirements: Send a valid user token in the Header:

```
{
    "user_token": "34n1r#9tokeng"
}
```

Return:

```
{
    "id": 1,
    "user_token": "34n1r#9tokeng",
    "user_name": "Rose",
    "subtotal": 32.9,
    "tax": 2,
    "total": 33.56,
    "created_at": "Mon Apr 28 2025 09:45:28 GM -0300 (Horário Padrão de Brasília)",
    "checkout_line_items": [
        {
            "burger_id": 1,
            "price": 3.29,
            "burger_name": "Classic Cheeseburger",
            "image_url": "classic_cheeseburger.jpg",
            "removed_ingredients": [
                {
                    "ingredient_id": 5,
                    "ingredient_name": "Cheese",
                    "price": 0.8
                }
            ],
            "ingredient_list": [
                {
                    "ingredient_id": 1,
                    "ingredient_name": "Burger Meat",
                    "price": 2
                },
                {
                    "ingredient_id": 2,
                    "ingredient_name": "Lettuce",
                    "price": 0.3
                },
                {
                    "ingredient_id": 3,
                    "ingredient_name": "Tomato",
                    "price": 0.5
                },
                {
                    "ingredient_id": 4,
                    "ingredient_name": "Onion",
                    "price": 0.4
                }
            ]
        },
        {
            "burger_id": 2,
            "price": 2.99,
            "burger_name": "Classic Hamburger",
            "image_url": "classic_hamburger.jpg",
            "removed_ingredients": [],
            "ingredient_list": [
                {
                    "ingredient_id": 1,
                    "ingredient_name": "Burger Meat",
                    "price": 2
                },
                {
                    "ingredient_id": 2,
                    "ingredient_name": "Lettuce",
                    "price": 0.3
                },
                {
                    "ingredient_id": 3,
                    "ingredient_name": "Tomato",
                    "price": 0.5
                },
                {
                    "ingredient_id": 4,
                    "ingredient_name": "Onion",
                    "price": 0.4
                }
            ]
        },
        {
            "burger_id": 3,
            "price": 3.99,
            "burger_name": "Bacon Cheeseburger",
            "image_url": "bacon_cheeseburger.jpg",
            "removed_ingredients": [],
            "ingredient_list": [
                {
                    "ingredient_id": 1,
                    "ingredient_name": "Burger Meat",
                    "price": 2
                },
                {
                    "ingredient_id": 2,
                    "ingredient_name": "Lettuce",
                    "price": 0.3
                },
                {
                    "ingredient_id": 3,
                    "ingredient_name": "Tomato",
                    "price": 0.5
                },
                {
                    "ingredient_id": 4,
                    "ingredient_name": "Onion",
                    "price": 0.4
                },
                {
                    "ingredient_id": 5,
                    "ingredient_name": "Cheese",
                    "price": 0.8
                },
                {
                    "ingredient_id": 6,
                    "ingredient_name": "Bacon",
                    "price": 1.5
                }
            ]
        }
    ]
}

```

- http://localhost:8080/api/checkout/save-order:



Requirement 1: Send a valid user token in the Header. Ex: 

user_token: 34nr#94@ngi4g

Requirement 2: Send a valid Payload to create a new ingredient in the body of this request. Ex:

```
{
    "user_token": "34nr#94@ngi4og",
    "user_name": "John",
    "checkout_data": [
      {
        "burger_id": 1,
        "ingredient_list": [1, 2, 3]
      },
      {
        "burger_id": 5,
        "ingredient_list": [1, 2, 7]
      },
      {
        "burger_id": 3,
        "ingredient_list": [1, 2, 3, 5]
      }
    ]
}

```

Return: none