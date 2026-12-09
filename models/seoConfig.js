const mongoose = require('mongoose');

const seoConfigSchema = new mongoose.Schema({
    identifier: {
        type: String,
        default: 'site_seo',
        unique: true
    },
    title: {
        type: String,
        default: 'Free URL Shortener – Create Short Links & QR Codes | Shortify'
    },
    description: {
        type: String,
        default: 'Shorten long URLs free with Shortify. Create custom branded links, download PNG QR codes, set expiry dates, and track real-time clicks with zero sign-up.'
    },
    keywords: {
        type: String,
        default: 'Shortify, Free URL Shortener, Create Short Links, QR Code Generator, Custom URL Shortener, Link Shortener Online, Track Link Clicks, Expiring Short URLs'
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('SeoConfig', seoConfigSchema);
