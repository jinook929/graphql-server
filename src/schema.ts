export const typeDefs = `#graphql
  type Book {
    id: ID!
    title: String
    author: String
  }
  type Game {
    id: ID!
    title: String!
    platform: [String!]!
    reviews: [Review!]
  }
  type Author {
    id: ID!
    name: String!
    verified: Boolean!
    reviews: [Review!]
  }
  type Review {
    id: ID!
    rating: Int!
    content: String!
    game: Game!
    author: Author!
  }

  type Query {
    books: [Book]
    book(id: ID!): Book
    games: [Game]
    game(id: ID!): Game
    reviews: [Review]
    review(id: ID!): Review
    authors: [Author]
    author(id: ID!): Author
  }

  type Mutation {
    addBook(input: AddBookInput!): Book
    addGame(input: AddGameInput!): Game
    updateGame(id: ID!, edits: EditGameInput!): Game
    deleteGame(id: ID!): Game
    addReview(input: AddReviewInput!): Review
    updateReview(id: ID!, edits: EditReviewInput!): Review
    deleteReview(id: ID!): Review
    addAuthor(input: AddAuthorInput!): Author
    updateAuthor(id: ID!, edits: EditAuthorInput!): Author
    deleteAuthor(id: ID!): Author
  }

  input AddReviewInput {
    rating: Int!
    content: String!
    author_id: ID!
    game_id: ID!
  }

  input EditReviewInput {
    rating: Int
    content: String
    author_id: ID!
    game_id: ID!
  }

  input AddGameInput {
    title: String!
    platform: [String!]!
  }

  input EditGameInput {
    title: String
    platform: [String!]
  }

  input AddAuthorInput {
    name: String!
    verified: Boolean!
  }

  input EditAuthorInput {
    name: String
    verified: Boolean
  }

  input AddBookInput {
    title: String!
    author: String!
  }
`;
