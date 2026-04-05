import { Content } from "./content";
describe('Content', () => {

it('should be able to create a content', () => {
 const content = new Content('This is a notification');

 expect(content).toBeTruthy();
 expect(content.value).toBe('This is a notification');
});

it('should not be able to create a content with less than 5 characters', () => {
  expect(() => {
    new Content('1234');
  }).toThrow();
});

it('should not be able to create a content with more than 240 characters', () => {
  expect(() => {
    new Content('a'.repeat(241));
  }).toThrow();
});
});
