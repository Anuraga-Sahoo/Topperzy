import mongoose from 'mongoose';
import BlogCategory from '@/models/BlogCategory';
import Blog from '@/models/Blog';

/**
 * Seeds sample categories and blog posts if none exist in the database.
 * This ensures the application works immediately and displays a beautiful educational blog.
 */
export async function seedBlogsIfNeeded() {
    try {
        // Auto-migrate any categories stored as strings to ObjectIds
        const blogsWithStrCategory = await Blog.find({ category: { $type: 'string' } });
        for (const blog of blogsWithStrCategory) {
            if (mongoose.Types.ObjectId.isValid(blog.category)) {
                await Blog.updateOne(
                    { _id: blog._id },
                    { $set: { category: new mongoose.Types.ObjectId(blog.category) } }
                );
                console.log(`Converted blog "${blog.title}" category string to ObjectId`);
            }
        }

        const getOrCreateCategory = async (name, slug) => {
            let cat = await BlogCategory.findOne({ slug });
            if (!cat) {
                cat = await BlogCategory.create({ name, slug });
                console.log(`Created missing category: ${name}`);
            }
            return cat;
        };

        const physicsCat = await getOrCreateCategory('Physics', 'physics');
        const mathCat = await getOrCreateCategory('Mathematics', 'mathematics');
        const chemistryCat = await getOrCreateCategory('Chemistry', 'chemistry');
        const guideCat = await getOrCreateCategory('Exam Guides', 'exam-guides');

        const blogCount = await Blog.countDocuments();
        if (blogCount === 0) {
            console.log('Seeding blog posts with LaTeX content...');
            const blogs = [
                {
                    title: "Understanding Einstein's Theory of Relativity: $E = mc^2$",
                    slug: "understanding-einsteins-theory-of-relativity",
                    excerpt: "An in-depth look into the physics of mass-energy equivalence, special relativity, and how to apply these concepts in JEE physics.",
                    content: `
                        <p>In physics, mass–energy equivalence is the relationship between mass and energy in a system's rest frame, where the two values differ only by a constant and the units of measurement. The principle is famously described by Albert Einstein's equation:</p>
                        $$E = mc^2$$
                        <p>Where:</p>
                        <ul>
                            <li>$E$ is the relativistic energy of the system</li>
                            <li>$m$ is the relativistic mass</li>
                            <li>$c$ is the speed of light in a vacuum ($3 \\times 10^8 \\text{ m/s}$)</li>
                        </ul>
                        <h3>The Derivation and Relativistic Mass</h3>
                        <p>When an object is in motion, its relativistic mass increases according to the Lorentz factor:</p>
                        $$m = \\frac{m_0}{\\sqrt{1 - \\frac{v^2}{c^2}}}$$
                        <p>Where $m_0$ represents the rest mass of the object and $v$ represents its velocity. As $v$ approaches $c$, the mass $m$ approaches infinity, which explains why no object with rest mass can accelerate to the speed of light.</p>
                        <h3>Importance for JEE/NEET aspirants</h3>
                        <p>In modern physics chapters, you will often find numerical problems asking to compute the energy released during nuclear fission or fusion reactions. In these cases, the mass defect $\\Delta m$ is converted directly into energy using the modified form:</p>
                        $$\\Delta E = \\Delta m \\cdot c^2$$
                        <p>Remember that if $\\Delta m$ is given in atomic mass units (amu), the equivalent energy is approximately calculated as:</p>
                        $$\\Delta E = \\Delta m \\times 931.5 \\text{ MeV}$$
                    `,
                    coverImage: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
                    coverImagePublicId: "blog_physics_seed",
                    category: physicsCat._id,
                    tags: ["Physics", "Modern Physics", "JEE Prep", "Relativity"],
                    status: "Published",
                    featured: true,
                    seoTitle: "Einstein's Theory of Relativity & E = mc2 Explained for JEE Physics",
                    seoDescription: "Learn Einstein's mass-energy equivalence equation with formulas, relativistic mass Lorentz factor, and solved modern physics examples for JEE Mains.",
                    keywords: "theory of relativity, mass energy equivalence, E=mc2, JEE physics, lorentz factor, nuclear physics",
                    canonicalUrl: "https://www.topperzy.com/blog/understanding-einsteins-theory-of-relativity",
                    readingTime: "5 min read",
                    wordCount: 420,
                    author: "Dr. Anurag Sahoo",
                    views: 128,
                    isDeleted: false,
                    publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000 * 2) // 2 days ago
                },
                {
                    title: "Mastering Quadratic Equations: Formulas, Roots & Graphs",
                    slug: "mastering-quadratic-equations",
                    excerpt: "Learn how to find roots of quadratic equations, analyze discriminant values, and sketch quadratic graphs for competitive examinations.",
                    content: `
                        <p>In algebra, a quadratic equation is any equation that can be rearranged in standard form as:</p>
                        $$ax^2 + bx + c = 0$$
                        <p>Where $x$ represents an unknown variable, and $a$, $b$, and $c$ represent known coefficients, with $a \\neq 0$. If $a = 0$, the equation becomes linear.</p>
                        <h3>The Quadratic Formula</h3>
                        <p>To find the roots of any standard quadratic equation, we use the quadratic formula:</p>
                        $$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$
                        <h3>The Discriminant ($D$)</h3>
                        <p>The term inside the square root, $D = b^2 - 4ac$, is known as the <strong>discriminant</strong>. It determines the nature of the roots:</p>
                        <ol>
                            <li>If $D > 0$, the equation has two distinct real roots.</li>
                            <li>If $D = 0$, the equation has one repeated real root (also known as coincident roots).</li>
                            <li>If $D < 0$, the roots are complex conjugate pairs, given by:</li>
                        </ol>
                        $$x = \\frac{-b \\pm i\\sqrt{|D|}}{2a}$$
                        <h3>Sum and Product of Roots</h3>
                        <p>If the roots are denoted as $\\alpha$ and $\\beta$, the relations between the roots and coefficients are:</p>
                        <ul>
                            <li>Sum of roots: $\\alpha + \\beta = -\\frac{b}{a}$</li>
                            <li>Product of roots: $\\alpha \\cdot \\beta = \\frac{c}{a}$</li>
                        </ul>
                    `,
                    coverImage: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
                    coverImagePublicId: "blog_math_seed",
                    category: mathCat._id,
                    tags: ["Mathematics", "Algebra", "JEE Prep", "Quadratic Equations"],
                    status: "Published",
                    featured: false,
                    seoTitle: "Quadratic Equations Formulas, Roots & Discriminant Guide",
                    seoDescription: "A comprehensive guide to solving quadratic equations. Learn about the discriminant, sum and product of roots, and step-by-step math examples.",
                    keywords: "quadratic equations, quadratic formula, algebra, discriminant, sum of roots, product of roots",
                    canonicalUrl: "https://www.topperzy.com/blog/mastering-quadratic-equations",
                    readingTime: "4 min read",
                    wordCount: 350,
                    author: "Prof. R. Sharma",
                    views: 84,
                    isDeleted: false,
                    publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000 * 5) // 5 days ago
                },
                {
                    title: "Chemical Equilibrium and the Law of Mass Action",
                    slug: "chemical-equilibrium-mass-action",
                    excerpt: "Understand how chemical equilibrium works, how to write the equilibrium constant expressions, and how Le Chatelier's principle shifts reactions.",
                    content: `
                        <p>Chemical equilibrium is the state in which both the reactants and products are present in concentrations which have no further tendency to change with time. Consider the general reversible chemical reaction:</p>
                        $$aA + bB \\rightleftharpoons cC + dD$$
                        <h3>The Law of Mass Action</h3>
                        <p>The Law of Mass Action states that the rate of a chemical reaction is directly proportional to the product of the active masses (molar concentrations) of the reacting substances.</p>
                        <p>At equilibrium, the rate of forward reaction equals the rate of backward reaction. The equilibrium constant $K_c$ is expressed as:</p>
                        $$K_c = \\frac{[C]^c [D]^d}{[A]^a [B]^b}$$
                        <p>Where $[A]$, $[B]$, $[C]$, and $[D]$ are the molar concentrations of reactants and products at equilibrium, and $a$, $b$, $c$, and $d$ are their stoichiometric coefficients.</p>
                        <h3>Equilibrium in Gas Phase ($K_p$)</h3>
                        <p>For reactions involving gases, we can write the equilibrium constant in terms of partial pressures ($K_p$):</p>
                        $$K_p = \\frac{(P_C)^c (P_D)^d}{(P_A)^a (P_B)^b}$$
                        <p>The relation between $K_p$ and $K_c$ is defined by:</p>
                        $$K_p = K_c (RT)^{\\Delta n_g}$$
                        <p>Where:</p>
                        <ul>
                            <li>$R$ is the universal gas constant</li>
                            <li>$T$ is the absolute temperature in Kelvin</li>
                            <li>$\\Delta n_g$ is the difference in number of moles of gaseous products and gaseous reactants: $\\Delta n_g = (c+d) - (a+b)$</li>
                        </ul>
                    `,
                    coverImage: "https://images.unsplash.com/photo-1532187643603-ba119ca4109e?auto=format&fit=crop&w=800&q=80",
                    coverImagePublicId: "blog_chem_seed",
                    category: chemistryCat._id,
                    tags: ["Chemistry", "Physical Chemistry", "NEET Prep", "Equilibrium"],
                    status: "Published",
                    featured: false,
                    seoTitle: "Chemical Equilibrium & Law of Mass Action - Kp Kc Relation",
                    seoDescription: "Learn physical chemistry chemical equilibrium principles. Master the relationship between Kp and Kc and understand the Law of Mass Action with formulas.",
                    keywords: "chemical equilibrium, law of mass action, Kp Kc relation, equilibrium constant, physical chemistry",
                    canonicalUrl: "https://www.topperzy.com/blog/chemical-equilibrium-mass-action",
                    readingTime: "6 min read",
                    wordCount: 480,
                    author: "Dr. Meera Patel",
                    views: 96,
                    isDeleted: false,
                    publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000 * 8) // 8 days ago
                },
                {
                    title: "Ultimate Guide to NEET 2027: Preparation Tips & Timetable",
                    slug: "ultimate-guide-neet-2027-preparation-tips",
                    excerpt: "A comprehensive handbook for future doctors. Learn how to plan your preparation, pick standard reference books, and structure your mock test schedules.",
                    content: `
                        <p>Cracking the National Eligibility cum Entrance Test (NEET) requires dedicated study, consistent practice, and a positive mindset. With over 20 lakh students competing, planning early is crucial.</p>
                        <h3>1. Deeply Understand the Syllabus</h3>
                        <p>Ensure you align your preparation strictly with the NCERT curriculum for Physics, Chemistry, and Biology (Botany and Zoology). Almost 90% of the questions in Biology are direct or indirect extractions from NCERT textbooks.</p>
                        <h3>2. Physics Strategy: Focus on Conceptual Math</h3>
                        <p>Many biology students find Physics challenging due to the heavy mathematical nature of mechanics and electromagnetism. Focus on basic mathematics tools (calculus, vectors, trigonometry) early on, and practice formula sheets daily.</p>
                        <h3>3. Perfect Study Schedule</h3>
                        <p>We recommend dividing your daily study hours into three parts:</p>
                        <ul>
                            <li><strong>Morning (4 Hours):</strong> Conceptual understanding and reading theory.</li>
                            <li><strong>Afternoon (3 Hours):</strong> Practicing MCQs and taking topic-wise tests on Topperzy.</li>
                            <li><strong>Evening (2 Hours):</strong> Revision of weak areas and error analysis.</li>
                        </ul>
                    `,
                    coverImage: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
                    coverImagePublicId: "blog_guide_seed",
                    category: guideCat._id,
                    tags: ["Exam Guides", "NEET Prep", "Study Schedule", "Strategy"],
                    status: "Published",
                    featured: false,
                    seoTitle: "NEET 2027 Ultimate Preparation Guide & Daily Timetable",
                    seoDescription: "Step-by-step preparation plan for NEET exam aspirants. Includes NCERT review strategies, subject-wise weightage tips, and mock test routines.",
                    keywords: "NEET preparation, NEET timetable, study strategy, doctor preparation, exam guide",
                    canonicalUrl: "https://www.topperzy.com/blog/ultimate-guide-neet-2027-preparation-tips",
                    readingTime: "4 min read",
                    wordCount: 390,
                    author: "Topperzy Editorial Team",
                    views: 342,
                    isDeleted: false,
                    publishedAt: new Date(Date.now() - 24 * 60 * 60 * 1000 * 10) // 10 days ago
                }
            ];

            await Blog.insertMany(blogs);
            console.log('Seeded database successfully with mock blogs.');
        }
    } catch (error) {
        console.error('Failed to seed blogs:', error);
    }
}
