import db from './_db.ts';
import { typeDefs } from './schema.ts';
type Game = typeof db.games[number];
type Author = typeof db.authors[number];
type Review = typeof db.reviews[number];

export const resolvers = {
  Query: {
    books: () => db.books,
    book: (_: unknown, args: { id: string }) => db.books.find((book) => book.id === args.id),
    games: () => db.games,
    game: (_: unknown, args: { id: string }) => db.games.find((game) => game.id === args.id),
    authors: () => db.authors,
    author: (_: unknown, args: { id: string }) => db.authors.find((author) => author.id === args.id),
    reviews: () => db.reviews,
    review: (_: unknown, args: { id: string }) => db.reviews.find((review) => review.id === args.id),
  },
  Game: {
    reviews: (parent: Game) => db.reviews.filter((review) => review.game_id === parent.id),
  },
  Author: {
    reviews: (parent: Author) => db.reviews.filter((review) => review.author_id === parent.id),
  },
  Review: {
    author: (parent: Review) => db.authors.find((author) => author.id === parent.author_id),
    game: (parent: Review) => db.games.find((game) => game.id === parent.game_id),
  },
  Mutation: {
    deleteGame: (_: unknown, args: { id: string }) => {
      const game = db.games.find((game) => game.id === args.id);
      if (!game) {
        throw new Error('Game not found');
      }
      db.games = db.games.filter((game) => game.id !== args.id);
      return game;
    },
    addGame: (_: unknown, args: { input: { title: string; platform: string[] } }) => {
      const newGame: Game = { ...args.input, id: (Math.floor(Math.random() * 1000000)).toString() };
      db.games.push(newGame);
      return newGame;
    },
    updateGame: (_: unknown, args: { id: string; edits: { title: string; platform: string[] } }) => {
      const game: Game | undefined = db.games.find((game) => game.id === args.id);
      if (!game) {
        throw new Error('Game not found');
      }
      game.title = args.edits.title ?? game.title;
      game.platform = args.edits.platform ?? game.platform;
      return game;
    },
    addReview: (_: unknown, args: { input: { rating: number; content: string; author_id: string; game_id: string } }) => {
      const newReview: Review = { ...args.input, id: (Math.floor(Math.random() * 1000000)).toString() };
      db.reviews.push(newReview);
      return newReview;
    },
    updateReview: (_: unknown, args: { id: string; edits: { rating: number; content: string; author_id: string; game_id: string } }) => {
      const review: Review | undefined = db.reviews.find((review) => review.id === args.id);
      if (!review) {
        throw new Error('Review not found');
      }
      review.rating = args.edits.rating ?? review.rating;
      review.content = args.edits.content ?? review.content;
      review.author_id = args.edits.author_id ?? review.author_id;
      review.game_id = args.edits.game_id ?? review.game_id;
      return review;
    },
    deleteReview: (_: unknown, args: { id: string }) => {
      const review = db.reviews.find((review) => review.id === args.id);
      if (!review) {
        throw new Error('Review not found');
      }
      db.reviews = db.reviews.filter((review) => review.id !== args.id);
      return review;
    },
    addAuthor: (_: unknown, args: { input: { name: string; verified: boolean } }) => {
      const newAuthor: Author = { ...args.input, id: (Math.floor(Math.random() * 1000000)).toString() };
      db.authors.push(newAuthor);
      return newAuthor;
    },
    updateAuthor: (_: unknown, args: { id: string; edits: { name: string; verified: boolean } }) => {
      const author: Author | undefined = db.authors.find((author) => author.id === args.id);
      if (!author) {
        throw new Error('Author not found');
      }
      author.name = args.edits.name ?? author.name;
      author.verified = args.edits.verified ?? author.verified;
      return author;
    },
    deleteAuthor: (_: unknown, args: { id: string }) => {
      const author = db.authors.find((author) => author.id === args.id);
      if (!author) {
        throw new Error('Author not found');
      }
      db.authors = db.authors.filter((author) => author.id !== args.id);
      return author;
    },
  },
};