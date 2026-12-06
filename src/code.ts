// The Rust on the landing page: real PolyPanel code, the same in every language of the site.
export const form = `fn form(&self, form: Form) -> Form {
    form.columns(2).schema([
        Section::make("Product").schema([
            TextInput::make("name").required().max_length(255),
            TextInput::make("sku").label("SKU").required().unique(),
            Select::make("category_id").relationship("categories", "name"),
        ]),
        Section::make("Pricing").schema([
            TextInput::make("price").numeric().required().min_value(0.0).prefix("$"),
            Toggle::make("is_featured").label("Featured"),
        ]),
    ])
}`;

export const table = `fn table(&self, table: Table) -> Table {
    table
        .columns([
            TextColumn::make("name").searchable().sortable(),
            TextColumn::make("price").money("USD").sortable(),
            TextColumn::make("status").badge(),
            IconColumn::make("is_featured").boolean(),
        ])
        .filters([
            SelectFilter::make("status").options(STATUSES).multiple(),
            TernaryFilter::make("is_featured"),
        ])
        .actions([Action::make("publish").icon("check-circle").requires_confirmation()])
}`;

export const dashboard = `Panel::make()
    .widgets([
        Stat::count("Products", "products").icon("shopping-bag"),
        Stat::sum("Units in stock", "products", "stock").color("info"),
    ])
    .widget(Chart::line("New customers", "customers").per_day("created_at", 14))
    .widget(Chart::doughnut("Products by status", "products").group_by("status"))`;

// In a Laravel for Rust app. The installer is a console command that PolyPanel's service provider
// adds, so the provider goes in first; lines starting with # are comments the shell ignores.
export const install = [
    'cargo add polypanel --git https://github.com/polypanel/polypanel',
    'npm install github:polypanel/react',
    '# Add PolyPanelServiceProvider in src/app.rs, then:',
    'cargo run -- polypanel:install',
];
