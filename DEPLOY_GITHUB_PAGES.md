# Deploying What the Freight to GitHub Pages

This guide is for someone who has never used GitHub before.

## What GitHub Pages does

GitHub Pages can host this website for free as a public link. People with the link can play the game in their browser.

Visitors cannot edit the website. Only someone with access to your GitHub account or someone you add as a collaborator can edit the files.

## Step 1: Create a GitHub account

Go to GitHub and create an account. Use a strong password and turn on two-factor authentication.

## Step 2: Create a repository

1. Click the `+` button near the top right.
2. Choose `New repository`.
3. Name it something like:

```text
what-the-freight
```

4. Choose `Public` if you want the free GitHub Pages path to be simple.
5. Click `Create repository`.

## Step 3: Upload the files

1. Open your new repository.
2. Click `Add file`.
3. Click `Upload files`.
4. Drag all files from this folder into GitHub.
5. Click `Commit changes`.

Make sure `index.html`, `styles.css`, and `game3d.mjs` are at the top level of the repository, not hidden inside another folder.

Correct:

```text
what-the-freight/index.html
what-the-freight/styles.css
what-the-freight/game3d.mjs
```

Not ideal:

```text
what-the-freight/what-the-freight-3d-site-v02/index.html
```

## Step 4: Turn on GitHub Pages

1. Open the repository.
2. Click `Settings`.
3. Click `Pages` in the left sidebar.
4. Under `Build and deployment`, choose:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/root`
5. Click `Save`.

GitHub will create a public website link. It may take a minute or two to appear.

## Step 5: Share the link

The final link usually looks like this:

```text
https://YOUR-GITHUB-USERNAME.github.io/what-the-freight/
```

Anyone can open that link and play.

## Editing from another device

Yes, you can edit from another device.

1. Log into GitHub on the other device.
2. Open the repository.
3. Click a file.
4. Click the pencil/edit button.
5. Make the change.
6. Commit the change.

GitHub Pages will update the live site after the commit.

## Protecting the website

To keep others from editing it:

- Do not share your GitHub password.
- Turn on two-factor authentication.
- Do not add collaborators unless you trust them.
- Keep the repository under your own account.

People can visit and play the website, but they cannot edit your files without repository access.
