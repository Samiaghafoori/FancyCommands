# FancyCat 🐱

A simple Node.js command-line tool that combines basic Linux `cat` and `wc` functionality.

## Section 1 — Command Description

### What does FancyCat do?

FancyCat is a simple command-line program that:

- Displays the contents of a text file.
- Counts the total number of lines.
- Checks whether a filename was provided.
- Checks whether the requested file exists.
- Handles empty files.

### Commands Combined

FancyCat combines two Linux commands:

- `cat` – Displays file contents.
- `wc` – Counts the number of lines.

### Technologies Used

- JavaScript
- Node.js
- File System (`fs`) module
- Command-line arguments (`process.argv`)

### How to Run

**1. Clone the repository:**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Open the project folder:**

```bash
cd FancyCommand
```

**3. Run the command:**

```bash
node fancyCat.js file.txt
```

Replace `file.txt` with your own filename.

### Example Output

```text
----- File Content -----
Hello World
Learning Node.js
Linux Commands
------------------------
Total Lines: 3
```

## Section 2 — AI-Assisted Programming

### What Did I Ask AI?

I asked AI questions such as:

- What does the Node.js `fs` module do?
- How does `process.argv` work?
- How can I check whether a file exists?
- How can I read a file and count its lines?
- What test cases and edge cases should I use?

### Where Did AI Help?

AI helped me understand filesystem operations, explain JavaScript concepts, identify possible edge cases and suggest testing scenarios.

It also helped me understand how Linux commands can be recreated using Node.js.

### Where Did I Think Independently?

I selected the FancyCat idea by combining the functionality of `cat` and `wc`.

I organized the project files, considered the expected output and tested the command with different inputs.

### What Did AI Get Wrong or Miss?

AI initially provided simplified line-counting logic that needed further consideration for blank lines and trailing newline characters.

This helped me understand why testing different file contents is important instead of relying only on one example.

## Conclusion

This project helped me understand how Linux filesystem commands work and how to recreate their basic functionality using Node.js.

I also learned how to use AI as a learning and debugging assistant while developing a small command-line tool.
