# Use a child theme

LeadFlow supports child themes. A child theme lets an agency keep brand customizations separate from the parent, so parent updates do not overwrite them.

## Start from the starter

Download the child theme starter from [leadflow-child-theme.zip](https://docs.leadflow.efeme.ng/downloads/leadflow-child-theme.zip). Extract it into `wp-content/themes/leadflow-child`, activate LeadFlow, then activate the child theme.

The starter is a starting point. Review and customize it before using it on a client site.

## What a child theme can override

| Area | How |
|---|---|
| Colors, typography, spacing | Add only the tokens you change to the child `theme.json`; the rest inherit from the parent. |
| Extra CSS | `style.css` |
| Hooks and filters | `functions.php` |
| Templates and parts | Copy a parent file from `templates/` or `parts/` into the child and edit it. |
| Patterns | Register additional patterns in the child `patterns/`. |

The parent already enqueues the child `style.css` when a child theme is active, so no manual enqueue is required.

## Example: change the accent color

In the child `theme.json`, override only the accent tokens:

```json
{
  "version": 3,
  "settings": {
    "color": {
      "palette": [
        { "slug": "accent", "color": "#15803D", "name": "Brand Green" },
        { "slug": "on-accent", "color": "#FFFFFF", "name": "On Accent" }
      ]
    }
  }
}
```

All blocks and forms that use the `accent` token restyle automatically.
