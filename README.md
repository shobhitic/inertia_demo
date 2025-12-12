# Inertia Demo

This a demo Rails app for showcasing Inertia.js.

## Step 1:

First, we create a simple blog app with Articles scaffold, that is the Rails way!

## Step 2:

Next, we add `inertia_rails` gem and instantiate it with the generator.

```bash
$ bundle add inertia_rails
$ bin/rails generate inertia:install
```

These are the options we chose, you can decide something else, the process remains the same.

```bash
inertia_demo main  ❯ bin/rails generate inertia:install
Installing Inertia's Rails adapter
Could not find a package.json file to install Inertia to.
Would you like to install Vite Ruby? (y/n) y
         run  bundle add vite_rails from "."
Vite Rails gem successfully installed
         run  bundle exec vite install from "."
Would you like to use TypeScript? (y/n) y
        gsub  app/views/layouts/application.html.erb
Vite Rails successfully installed
Adding package manager install to bin/setup
      insert  bin/setup
Adding TypeScript support
What framework do you want to use with Inertia? [react, vue, svelte] (react) react
         run  npm add @types/react @types/react-dom typescript --silent from "."
Copying tsconfig and types
      create  tsconfig.json
      create  tsconfig.node.json
      create  tsconfig.app.json
      create  app/frontend/types/vite-env.d.ts
      create  app/frontend/types/globals.d.ts
      create  app/frontend/types/index.ts
Adding TypeScript check scripts to package.json
         run  npm pkg set scripts.check="tsc -p tsconfig.app.json && tsc -p tsconfig.node.json" from "."
Would you like to install Tailwind CSS? (y/n) y
Installing Tailwind CSS
         run  npm add tailwindcss @tailwindcss/vite @tailwindcss/forms @tailwindcss/typography --silent from "."
     prepend  vite.config.ts
      insert  vite.config.ts
      create  app/frontend/entrypoints/application.css
Adding Tailwind CSS to the application layout
      insert  app/views/layouts/application.html.erb
Adding Inertia's Rails adapter initializer
      create  config/initializers/inertia_rails.rb
Installing Inertia npm packages
         run  npm add @inertiajs/react@latest @vitejs/plugin-react react react-dom vite@latest --silent from "."
Adding Vite plugin for react
      insert  vite.config.ts
     prepend  vite.config.ts
Copying inertia.tsx entrypoint
      create  app/frontend/entrypoints/inertia.tsx
Copying InertiaController
      create  app/controllers/inertia_controller.rb
Adding inertia.tsx script tag to the application layout
      insert  app/views/layouts/application.html.erb
Adding Vite React Refresh tag to the application layout
      insert  app/views/layouts/application.html.erb
        gsub  app/views/layouts/application.html.erb
Copying example Inertia controller
      create  app/controllers/inertia_example_controller.rb
Adding a route for the example Inertia controller
       route  get 'inertia-example', to: 'inertia_example#index'
       route  root 'inertia_example#index'
Copying page assets
      create  app/frontend/pages/inertia_example/index.module.css
      create  app/frontend/assets/rails.svg
      create  app/frontend/assets/react.svg
      create  app/frontend/assets/inertia.svg
      create  app/frontend/assets/vite_ruby.svg
      create  app/frontend/pages/inertia_example/index.tsx
Copying bin/dev
    conflict  bin/dev
Overwrite /home/shobhit/Work/shobhit/rails/inertia_demo/bin/dev? (enter "h" for help) [Ynaqdhm] Y
       force  bin/dev
Adding redirect to localhost
       route
                # Redirect to localhost from 127.0.0.1 to use same IP address with Vite server
                constraints(host: "127.0.0.1") do
                  get "(*path)", to: redirect { |params, req| "#{req.protocol}localhost:#{req.port}/#{params[:path]}" }
                end
Inertia's Rails adapter successfully installed
```

**Important caveat:** We flipped the order in `Procfile.dev` of commands from vite first to web first, so rails can run on port 3000 rather than 3100.

## Step 3:

We created a scaffold with Inertia views. The command we used was:

```bash
$ bin/rails generate inertia:scaffold post title:string body:text --inertia-templates inertia_tw_templates
```

This created a tailwind styles scaffold for Posts. You can check that the functionality at this point is exactly the same.

The only difference is, one is being made with React, and the other is plain ol' HTML.


## Step 4:

Played around with views to show the changes that are there.
