//const {getRandomNumber, celiciusToFahrenheit} = require('./utils');
import getPostsLength, {getAllPosts} from './postController.js';

//console.log(`Random Number: ${getRandomNumber()}`);
//console.log(`Fahrenheit: ${celiciusToFahrenheit(20)}`);
console.log(`All Posts: ${getAllPosts()}`);
console.log(`Posts Length: ${getPostsLength()}`);