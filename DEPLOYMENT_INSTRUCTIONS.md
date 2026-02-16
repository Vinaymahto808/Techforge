# TechForge - InfinityFree Deployment Instructions

## Files Ready for Deployment

The `htdocs` folder contains all files ready to upload to InfinityFree.

## Deployment Steps

### 1. Login to InfinityFree
- Go to https://infinityfree.net
- Login to your control panel

### 2. Access File Manager
- Click on "File Manager" in the control panel
- Navigate to the `htdocs` folder (or `public_html`)

### 3. Upload Files
- Delete any existing files in the htdocs folder
- Upload ALL files from the `htdocs` folder in this project:
  - index.html
  - .htaccess (important for routing)
  - logo.png
  - asset-manifest.json
  - /static folder (contains CSS and JS)
  - /images folder (contains all images)

### 4. Set Permissions
- Ensure .htaccess file has 644 permissions
- Ensure folders have 755 permissions
- Ensure files have 644 permissions

### 5. Test Your Site
- Visit your domain (e.g., yourdomain.infinityfreeapp.com)
- Test all pages: Home, Contact, Policy
- Test navigation and routing

## Important Notes

- The .htaccess file handles React Router routing
- All routes will work correctly (/, /contact, /policy)
- Images are optimized and compressed
- GZIP compression is enabled for faster loading
- Static assets are cached for better performance

## Troubleshooting

### If pages show 404 errors:
- Make sure .htaccess file is uploaded
- Check that mod_rewrite is enabled (it should be by default on InfinityFree)

### If images don't load:
- Check that the /images folder is uploaded correctly
- Verify file permissions are correct

### If CSS/JS doesn't load:
- Check that the /static folder is uploaded correctly
- Clear your browser cache

## File Structure in htdocs:

```
htdocs/
├── .htaccess
├── index.html
├── logo.png
├── asset-manifest.json
├── images/
│   ├── ai-content-project.jpeg
│   ├── crm-project.jpeg
│   ├── dashboard-project.jpeg
│   ├── ecommerce-project.jpeg
│   ├── fintech-project.jpeg
│   ├── healthcare-project.jpeg
│   ├── service-ai.jpeg
│   ├── service-automation.jpeg
│   ├── service-crm.jpeg
│   ├── service-ecommerce.jpeg
│   ├── service-mobile.jpeg
│   └── service-tools.jpeg
└── static/
    ├── css/
    │   ├── main.b12fd7ab.css
    │   └── main.b12fd7ab.css.map
    └── js/
        ├── main.94407bd7.js
        ├── main.94407bd7.js.LICENSE.txt
        └── main.94407bd7.js.map
```

## Support

If you encounter any issues, check:
1. InfinityFree documentation: https://forum.infinityfree.net
2. File permissions are correct
3. .htaccess file is present and readable
