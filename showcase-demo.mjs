/**
 * Comprehensive showcase of Express.js server with Chalk logging
 * 
 * This demonstrates:
 * - Colored request/response logging
 * - Authentication and authorization
 * - Advanced Joi validation
 * - Session management
 * - Error handling
 * 
 * Usage: node showcase-demo.mjs
 */

import { app, server } from './src/server.mjs';
import { setTimeout } from 'timers/promises';
import chalk from 'chalk';

async function showcaseServer() {
    console.log(chalk.bgCyan.black.bold('  🌟 COMPLETE SERVER SHOWCASE  '));
    console.log();
    
    await setTimeout(2000);
    
    const request = (await import('supertest')).default;
    
    try {
        console.log(chalk.yellow.bold('🎬 Scenario 1: Successful User Workflow'));
        console.log(chalk.gray('─'.repeat(60)));
        
        // 1. Create user with session
        console.log(`\n${chalk.blue('1.')} ${chalk.bold('Creating user with session header:')}`);
        const createUser = await request(app)
            .post('/users')
            .set('Authorization', 'Bearer test-token')
            .set('x-session-id', 'session-abc123')
            .send({
                name: 'Анна Петрова',
                email: 'anna.petrova@example.com',
                age: 29,
                role: 'moderator',
                phone: '+380991234567',
                preferences: {
                    theme: 'dark',
                    language: 'uk',
                    notifications: true
                }
            });
        
        // 2. Get users list with pagination
        console.log(`\n${chalk.blue('2.')} ${chalk.bold('Getting paginated users list:')}`);
        await request(app)
            .get('/users?page=1&limit=5&sort=name&order=asc')
            .set('Authorization', 'Bearer test-token')
            .set('x-session-id', 'session-abc123');
        
        // 3. Update user
        console.log(`\n${chalk.blue('3.')} ${chalk.bold('Updating existing user:')}`);
        await request(app)
            .put('/users/123')
            .set('Authorization', 'Bearer test-token')
            .set('x-session-id', 'session-abc123')
            .send({
                age: 30,
                preferences: {
                    theme: 'light',
                    notifications: false
                }
            });
        
        await setTimeout(1000);
        
        console.log(`\n${chalk.red.bold('🚫 Scenario 2: Authentication & Validation Failures')}`);
        console.log(chalk.gray('─'.repeat(60)));
        
        // 4. No authentication
        console.log(`\n${chalk.red('4.')} ${chalk.bold('Trying to access without auth:')}`);
        await request(app).get('/users');
        
        // 5. Invalid token format
        console.log(`\n${chalk.red('5.')} ${chalk.bold('Invalid token format:')}`);
        await request(app)
            .get('/users')
            .set('Authorization', 'InvalidFormat token123');
        
        // 6. Validation errors
        console.log(`\n${chalk.red('6.')} ${chalk.bold('Multiple validation errors:')}`);
        await request(app)
            .post('/users')
            .set('Authorization', 'Bearer test-token')
            .send({
                name: 'X',                    // Too short
                email: 'not-an-email',       // Invalid format
                age: 16,                     // Too young
                role: 'invalid-role',        // Invalid enum
                phone: 'abc123',             // Invalid phone
                unknownField: 'not-allowed'  // Unknown field
            });
        
        await setTimeout(1000);
        
        console.log(`\n${chalk.magenta.bold('👑 Scenario 3: Admin Article Operations')}`);
        console.log(chalk.gray('─'.repeat(60)));
        
        // 7. Admin creates article
        console.log(`\n${chalk.blue('7.')} ${chalk.bold('Admin creating comprehensive article:')}`);
        await request(app)
            .post('/articles')
            .set('Authorization', 'Bearer admin-token')
            .set('x-session-id', 'admin-session-xyz789')
            .send({
                title: 'Масштабне впровадження валідації з Joi та Chalk',
                content: 'Ця стаття детально розглядає процес впровадження комплексної системи валідації даних у додатках Express.js з використанням бібліотеки Joi для створення схем валідації та Chalk для красивого кольорового логування. Розглядаються патерни обробки помилок, автентифікації та авторизації користувачів, а також управління сесіями.',
                category: 'technology',
                tags: ['nodejs', 'express', 'joi', 'validation', 'chalk', 'logging'],
                status: 'published',
                featured: true,
                publishedAt: new Date().toISOString(),
                metadata: {
                    author: 'Senior Developer Team',
                    source: 'https://techblog.example.com/joi-chalk-guide',
                    readTime: 12
                }
            });
        
        // 8. Non-admin tries to create article
        console.log(`\n${chalk.red('8.')} ${chalk.bold('Regular user tries admin operation:')}`);
        await request(app)
            .post('/articles')
            .set('Authorization', 'Bearer user-token')
            .send({
                title: 'Unauthorized Article',
                content: 'This should fail due to insufficient permissions.',
                category: 'technology'
            });
        
        // 9. Article with validation errors
        console.log(`\n${chalk.red('9.')} ${chalk.bold('Article with multiple validation errors:')}`);
        await request(app)
            .post('/articles')
            .set('Authorization', 'Bearer admin-token')
            .send({
                title: 'Bad',                           // Too short
                content: 'Short',                      // Too short  
                category: 'invalid-category',          // Invalid enum
                tags: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k'], // Too many + too short
                status: 'invalid-status',              // Invalid enum
                metadata: {
                    author: 'X',                       // Too short
                    source: 'not-a-url',             // Invalid URL
                    readTime: -1                       // Below minimum
                }
            });
        
        await setTimeout(1000);
        
        console.log(`\n${chalk.cyan.bold('🔍 Scenario 4: Advanced Query Operations')}`);
        console.log(chalk.gray('─'.repeat(60)));
        
        // 10. Complex article query
        console.log(`\n${chalk.blue('10.')} ${chalk.bold('Complex article filtering:')}`);
        await request(app)
            .get('/articles?page=1&limit=10&category=technology&status=published&featured=true&sort=publishedAt&order=desc&search=validation')
            .set('Authorization', 'Bearer admin-token');
        
        // 11. Invalid query parameters
        console.log(`\n${chalk.red('11.')} ${chalk.bold('Invalid query parameters:')}`);
        await request(app)
            .get('/articles?page=0&limit=200&category=invalid&sort=wrong-field&order=invalid')
            .set('Authorization', 'Bearer admin-token');
        
        // 12. Invalid parameter format
        console.log(`\n${chalk.red('12.')} ${chalk.bold('Invalid article ID format:')}`);
        await request(app)
            .get('/articles/invalid@id#123!')
            .set('Authorization', 'Bearer admin-token');
        
        await setTimeout(1000);
        
        console.log(`\n${chalk.green.bold('🔄 Scenario 5: Session Management')}`);
        console.log(chalk.gray('─'.repeat(60)));
        
        // 13. Same session, different request
        console.log(`\n${chalk.blue('13.')} ${chalk.bold('Reusing existing session:')}`);
        await request(app)
            .get('/users/123')
            .set('Authorization', 'Bearer test-token')
            .set('x-session-id', 'session-abc123');
        
        // 14. New session
        console.log(`\n${chalk.blue('14.')} ${chalk.bold('Creating new session:')}`);
        await request(app)
            .get('/users/123')
            .set('Authorization', 'Bearer test-token')
            .set('x-session-id', 'new-session-def456');
        
        // 15. No session header
        console.log(`\n${chalk.blue('15.')} ${chalk.bold('Request without session:')}`);
        await request(app)
            .get('/users/123')
            .set('Authorization', 'Bearer test-token');
        
        await setTimeout(1000);
        
        console.log(`\n${chalk.yellow.bold('🌐 Scenario 6: Root Route & 404 Handling')}`);
        console.log(chalk.gray('─'.repeat(60)));
        
        // 16. Root route (no auth needed)
        console.log(`\n${chalk.blue('16.')} ${chalk.bold('Accessing public root route:')}`);
        await request(app).get('/');
        
        // 17. Non-existent route
        console.log(`\n${chalk.red('17.')} ${chalk.bold('Accessing non-existent route:')}`);
        await request(app)
            .get('/non-existent-route')
            .set('Authorization', 'Bearer test-token');
        
        console.log();
        console.log(chalk.bgGreen.black.bold('  ✨ SHOWCASE COMPLETED!  '));
        console.log();
        console.log(chalk.green('🎨 Demonstrated features:'));
        console.log(`${chalk.gray('   ├─')} Colorful HTTP method logging`);
        console.log(`${chalk.gray('   ├─')} Response time tracking`);
        console.log(`${chalk.gray('   ├─')} Authentication success/failure logs`);
        console.log(`${chalk.gray('   ├─')} Detailed validation error reporting`);
        console.log(`${chalk.gray('   ├─')} Session management tracking`);
        console.log(`${chalk.gray('   ├─')} Admin vs User role differentiation`);
        console.log(`${chalk.gray('   ├─')} 404 and error handling`);
        console.log(`${chalk.gray('   └─')} Structured, hierarchical log output`);
        console.log();
        
    } catch (error) {
        console.error(chalk.red('❌ Showcase error:'), error.message);
    } finally {
        server.close();
        console.log(chalk.gray('👋 Server stopped. Showcase complete!'));
    }
}

showcaseServer();