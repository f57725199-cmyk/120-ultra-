
import { SeasonStructure, SeasonMonth } from '../types';

// Helper to create a month structure
const createMonth = (month: SeasonMonth, items: {subjectId: string, title: string, chapterId: string}[] = []): any => ({
    month,
    chapterIds: items.map(i => i.chapterId),
    items: items
});

// DEFAULT SYLLABUS DATA FOR CLASSES 9-12 (As per Syllabus Structure)

export const CLASS_9_SYLLABUS: SeasonStructure = {
    classLevel: '9',
    months: {
        'JAN': createMonth('JAN', [
            { subjectId: 'math', title: 'Number Systems', chapterId: 'c9-math-1' },
            { subjectId: 'math', title: 'Polynomials (Start)', chapterId: 'c9-math-2' },
            { subjectId: 'physics', title: 'Motion', chapterId: 'c9-phy-1' },
            { subjectId: 'chemistry', title: 'Matter in Our Surroundings', chapterId: 'c9-chem-1' },
            { subjectId: 'biology', title: 'Cell – Structure & Function', chapterId: 'c9-bio-1' },
            { subjectId: 'history', title: 'French Revolution', chapterId: 'c9-hist-1' },
            { subjectId: 'geography', title: 'India – Size & Location', chapterId: 'c9-geo-1' },
            { subjectId: 'civics', title: 'What is Democracy', chapterId: 'c9-civ-1' },
            { subjectId: 'economics', title: 'Village Palampur', chapterId: 'c9-eco-1' }
        ]),
        'FEB': createMonth('FEB', [
            { subjectId: 'math', title: 'Polynomials (Complete)', chapterId: 'c9-math-2' },
            { subjectId: 'math', title: 'Linear Equations in 2 Variables (Start)', chapterId: 'c9-math-3' },
            { subjectId: 'physics', title: 'Force & Laws of Motion', chapterId: 'c9-phy-2' },
            { subjectId: 'chemistry', title: 'Is Matter Around Us Pure', chapterId: 'c9-chem-2' },
            { subjectId: 'biology', title: 'Tissues', chapterId: 'c9-bio-2' },
            { subjectId: 'history', title: 'Socialism in Europe', chapterId: 'c9-hist-2' },
            { subjectId: 'geography', title: 'Physical Features of India', chapterId: 'c9-geo-2' },
            { subjectId: 'civics', title: 'Constitutional Design', chapterId: 'c9-civ-2' },
            { subjectId: 'economics', title: 'People as Resource', chapterId: 'c9-eco-2' }
        ]),
        'MAR': createMonth('MAR', [
            { subjectId: 'math', title: 'Linear Equations (Complete)', chapterId: 'c9-math-3' },
            { subjectId: 'math', title: 'Coordinate Geometry', chapterId: 'c9-math-4' },
            { subjectId: 'physics', title: 'Gravitation', chapterId: 'c9-phy-3' },
            { subjectId: 'chemistry', title: 'Atoms & Molecules', chapterId: 'c9-chem-3' },
            { subjectId: 'biology', title: 'Diversity in Living Organisms', chapterId: 'c9-bio-3' },
            { subjectId: 'history', title: 'Nazism in Germany', chapterId: 'c9-hist-3' },
            { subjectId: 'geography', title: 'Drainage', chapterId: 'c9-geo-3' },
            { subjectId: 'civics', title: 'Electoral Politics', chapterId: 'c9-civ-3' },
            { subjectId: 'economics', title: 'Poverty as a Challenge', chapterId: 'c9-eco-3' }
        ]),
        'APR': createMonth('APR', [
            { subjectId: 'math', title: 'Lines & Angles', chapterId: 'c9-math-5' },
            { subjectId: 'math', title: 'Triangles (Start)', chapterId: 'c9-math-6' },
            { subjectId: 'physics', title: 'Work & Energy', chapterId: 'c9-phy-4' },
            { subjectId: 'chemistry', title: 'Structure of Atom', chapterId: 'c9-chem-4' },
            { subjectId: 'biology', title: 'Why Do We Fall Ill', chapterId: 'c9-bio-4' },
            { subjectId: 'history', title: 'Forest Society', chapterId: 'c9-hist-4' },
            { subjectId: 'geography', title: 'Climate', chapterId: 'c9-geo-4' },
            { subjectId: 'civics', title: 'Working of Institutions', chapterId: 'c9-civ-4' },
            { subjectId: 'economics', title: 'Food Security', chapterId: 'c9-eco-4' }
        ]),
        'MAY': createMonth('MAY', [
            { subjectId: 'math', title: 'Triangles (Complete)', chapterId: 'c9-math-6' },
            { subjectId: 'math', title: 'Quadrilaterals', chapterId: 'c9-math-7' },
            { subjectId: 'physics', title: 'Sound', chapterId: 'c9-phy-5' },
            { subjectId: 'chemistry', title: 'Chemical Reactions & Equations', chapterId: 'c9-chem-5' },
            { subjectId: 'biology', title: 'Natural Resources', chapterId: 'c9-bio-5' },
            { subjectId: 'history', title: 'Pastoralists in Modern World', chapterId: 'c9-hist-5' },
            { subjectId: 'geography', title: 'Natural Vegetation & Wildlife', chapterId: 'c9-geo-5' },
            { subjectId: 'civics', title: 'Democratic Rights', chapterId: 'c9-civ-5' }
        ]),
        'JUN': createMonth('JUN', [
            { subjectId: 'math', title: 'Circles', chapterId: 'c9-math-8' },
            { subjectId: 'math', title: 'Heron’s Formula', chapterId: 'c9-math-9' },
            { subjectId: 'geography', title: 'Population', chapterId: 'c9-geo-6' },
            { subjectId: 'general', title: 'First Full Revision', chapterId: 'c9-rev-1' }
        ]),
        'JUL': createMonth('JUL', [
            { subjectId: 'math', title: 'Surface Areas & Volumes', chapterId: 'c9-math-10' },
            { subjectId: 'math', title: 'Statistics', chapterId: 'c9-math-11' },
            { subjectId: 'science', title: 'Numericals Practice', chapterId: 'c9-sci-prac-1' },
            { subjectId: 'social', title: 'Maps Practice', chapterId: 'c9-sst-map-1' }
        ]),
        'AUG': createMonth('AUG', [
            { subjectId: 'math', title: 'Probability', chapterId: 'c9-math-12' },
            { subjectId: 'math', title: 'Full Maths Revision (Round 1)', chapterId: 'c9-math-rev-1' },
            { subjectId: 'science', title: 'Physics Numericals & Reactions', chapterId: 'c9-sci-prac-2' },
            { subjectId: 'social', title: 'Civics + Eco Full Revision', chapterId: 'c9-sst-rev-1' }
        ]),
        'SEP': createMonth('SEP', [
            { subjectId: 'math', title: 'Sample Papers', chapterId: 'c9-math-sample' },
            { subjectId: 'science', title: 'Case-based Questions', chapterId: 'c9-sci-case' },
            { subjectId: 'social', title: '3 & 5 Mark Answers Practice', chapterId: 'c9-sst-ans' }
        ]),
        'OCT': createMonth('OCT', [
            { subjectId: 'general', title: 'Full Syllabus Revision (Round 2)', chapterId: 'c9-rev-2' },
            { subjectId: 'general', title: 'Weekly One Subject Test', chapterId: 'c9-test-weekly' }
        ]),
        'NOV': createMonth('NOV', [
             { subjectId: 'general', title: 'Exam Mode: Mock Tests', chapterId: 'c9-exam-mode-1' },
             { subjectId: 'general', title: 'Time Management Drill', chapterId: 'c9-exam-drill' }
        ]),
        'DEC': createMonth('DEC', [
             { subjectId: 'general', title: 'Final Polish: Formulas & Maps', chapterId: 'c9-exam-polish' },
             { subjectId: 'general', title: 'Important Questions Only', chapterId: 'c9-exam-imp' }
        ])
    }
};

export const CLASS_10_SYLLABUS: SeasonStructure = {
    classLevel: '10',
    months: {
        'JAN': createMonth('JAN', [
            { subjectId: 'math', title: 'Real Numbers', chapterId: 'c10-math-1' },
            { subjectId: 'math', title: 'Polynomials', chapterId: 'c10-math-2' },
            { subjectId: 'physics', title: 'Light (Part 1)', chapterId: 'c10-phy-1' },
            { subjectId: 'chemistry', title: 'Chemical Reactions', chapterId: 'c10-chem-1' },
            { subjectId: 'biology', title: 'Life Processes (Nutrition)', chapterId: 'c10-bio-1' },
            { subjectId: 'history', title: 'Rise of Nationalism in Europe', chapterId: 'c10-hist-1' },
            { subjectId: 'civics', title: 'Power Sharing', chapterId: 'c10-civ-1' },
            { subjectId: 'geography', title: 'Resources & Development', chapterId: 'c10-geo-1' },
            { subjectId: 'economics', title: 'Development', chapterId: 'c10-eco-1' }
        ]),
        'FEB': createMonth('FEB', [
            { subjectId: 'math', title: 'Pair of Linear Equations', chapterId: 'c10-math-3' },
            { subjectId: 'physics', title: 'Light (Part 2)', chapterId: 'c10-phy-2' },
            { subjectId: 'chemistry', title: 'Acids, Bases & Salts', chapterId: 'c10-chem-2' },
            { subjectId: 'biology', title: 'Respiration, Circulation, Excretion', chapterId: 'c10-bio-2' },
            { subjectId: 'history', title: 'Nationalism in India', chapterId: 'c10-hist-2' },
            { subjectId: 'civics', title: 'Federalism', chapterId: 'c10-civ-2' },
            { subjectId: 'geography', title: 'Agriculture', chapterId: 'c10-geo-2' },
            { subjectId: 'economics', title: 'Sectors of Indian Economy', chapterId: 'c10-eco-2' }
        ]),
        'MAR': createMonth('MAR', [
            { subjectId: 'math', title: 'Quadratic Equations', chapterId: 'c10-math-4' },
            { subjectId: 'physics', title: 'Human Eye & Colourful World', chapterId: 'c10-phy-3' },
            { subjectId: 'chemistry', title: 'Metals & Non-metals', chapterId: 'c10-chem-3' },
            { subjectId: 'biology', title: 'Control & Coordination', chapterId: 'c10-bio-3' },
            { subjectId: 'history', title: 'Making of Global World', chapterId: 'c10-hist-3' },
            { subjectId: 'civics', title: 'Gender, Religion & Caste', chapterId: 'c10-civ-3' },
            { subjectId: 'geography', title: 'Water Resources', chapterId: 'c10-geo-3' },
            { subjectId: 'economics', title: 'Money & Credit', chapterId: 'c10-eco-3' }
        ]),
        'APR': createMonth('APR', [
            { subjectId: 'math', title: 'Arithmetic Progressions', chapterId: 'c10-math-5' },
            { subjectId: 'physics', title: 'Electricity', chapterId: 'c10-phy-4' },
            { subjectId: 'chemistry', title: 'Carbon & its Compounds (Part 1)', chapterId: 'c10-chem-4' },
            { subjectId: 'biology', title: 'How do Organisms Reproduce', chapterId: 'c10-bio-4' },
            { subjectId: 'history', title: 'Age of Industrialisation', chapterId: 'c10-hist-4' },
            { subjectId: 'civics', title: 'Political Parties', chapterId: 'c10-civ-4' },
            { subjectId: 'geography', title: 'Minerals & Energy', chapterId: 'c10-geo-4' },
            { subjectId: 'economics', title: 'Globalisation', chapterId: 'c10-eco-4' }
        ]),
        'MAY': createMonth('MAY', [
            { subjectId: 'math', title: 'Triangles', chapterId: 'c10-math-6' },
            { subjectId: 'math', title: 'Coordinate Geometry', chapterId: 'c10-math-7' },
            { subjectId: 'physics', title: 'Magnetism', chapterId: 'c10-phy-5' },
            { subjectId: 'chemistry', title: 'Carbon & its Compounds (Part 2)', chapterId: 'c10-chem-5' },
            { subjectId: 'biology', title: 'Heredity & Evolution', chapterId: 'c10-bio-5' },
            { subjectId: 'history', title: 'Print Culture', chapterId: 'c10-hist-5' },
            { subjectId: 'geography', title: 'Manufacturing Industries', chapterId: 'c10-geo-5' }
        ]),
        'JUN': createMonth('JUN', [
            { subjectId: 'math', title: 'Trigonometry (Intro + Identities)', chapterId: 'c10-math-8' },
            { subjectId: 'geography', title: 'Lifelines of National Economy', chapterId: 'c10-geo-6' },
            { subjectId: 'general', title: 'First Full Revision', chapterId: 'c10-rev-1' }
        ]),
        'JUL': createMonth('JUL', [
            { subjectId: 'math', title: 'Trigonometry (Heights & Distances)', chapterId: 'c10-math-9' },
            { subjectId: 'math', title: 'Circles', chapterId: 'c10-math-10' },
            { subjectId: 'science', title: 'Numericals & Derivations', chapterId: 'c10-sci-prac-1' },
            { subjectId: 'social', title: 'Maps Practice', chapterId: 'c10-sst-map-1' }
        ]),
        'AUG': createMonth('AUG', [
            { subjectId: 'math', title: 'Constructions', chapterId: 'c10-math-11' },
            { subjectId: 'math', title: 'Areas Related to Circles', chapterId: 'c10-math-12' },
            { subjectId: 'science', title: 'Case-study Practice', chapterId: 'c10-sci-case' },
            { subjectId: 'social', title: 'Civics + Economics Full Revision', chapterId: 'c10-sst-rev-1' }
        ]),
        'SEP': createMonth('SEP', [
            { subjectId: 'math', title: 'Surface Areas & Volumes', chapterId: 'c10-math-13' },
            { subjectId: 'math', title: 'Statistics', chapterId: 'c10-math-14' },
            { subjectId: 'math', title: 'Probability', chapterId: 'c10-math-15' },
            { subjectId: 'science', title: 'PYQ Numericals', chapterId: 'c10-sci-pyq' },
            { subjectId: 'social', title: 'Full SST PYQ Practice', chapterId: 'c10-sst-pyq' }
        ]),
        'OCT': createMonth('OCT', [
            { subjectId: 'general', title: 'Full Syllabus Revision (Round 2)', chapterId: 'c10-rev-2' },
            { subjectId: 'general', title: 'Writing Speed Focus', chapterId: 'c10-speed' }
        ]),
        'NOV': createMonth('NOV', [
             { subjectId: 'general', title: 'Pre-Board Mode', chapterId: 'c10-pre-board' },
             { subjectId: 'general', title: 'Full Length Sample Papers', chapterId: 'c10-sample' }
        ]),
        'DEC': createMonth('DEC', [
             { subjectId: 'general', title: 'Final Board Mode', chapterId: 'c10-final' },
             { subjectId: 'general', title: 'Important Questions & Diagrams', chapterId: 'c10-imp' }
        ])
    }
};

export const CLASS_11_SYLLABUS: SeasonStructure = {
    classLevel: '11',
    months: {
        'JAN': createMonth('JAN', [
            { subjectId: 'physics', title: 'Physical World & Units', chapterId: 'c11-phy-1' },
            { subjectId: 'chemistry', title: 'Basic Concepts of Chemistry', chapterId: 'c11-chem-1' },
            { subjectId: 'chemistry', title: 'Structure of Atom (Start)', chapterId: 'c11-chem-2' },
            { subjectId: 'math', title: 'Sets', chapterId: 'c11-math-1' },
            { subjectId: 'math', title: 'Relations & Functions', chapterId: 'c11-math-2' }
        ]),
        'FEB': createMonth('FEB', [
            { subjectId: 'physics', title: 'Motion in Straight Line', chapterId: 'c11-phy-2' },
            { subjectId: 'chemistry', title: 'Structure of Atom (Complete)', chapterId: 'c11-chem-2' },
            { subjectId: 'math', title: 'Trigonometric Functions', chapterId: 'c11-math-3' }
        ]),
        'MAR': createMonth('MAR', [
            { subjectId: 'physics', title: 'Motion in a Plane', chapterId: 'c11-phy-3' },
            { subjectId: 'chemistry', title: 'Classification of Elements', chapterId: 'c11-chem-3' },
            { subjectId: 'math', title: 'Trigonometric Equations', chapterId: 'c11-math-4' }
        ]),
        'APR': createMonth('APR', [
            { subjectId: 'physics', title: 'Laws of Motion', chapterId: 'c11-phy-4' },
            { subjectId: 'chemistry', title: 'Chemical Bonding', chapterId: 'c11-chem-4' },
            { subjectId: 'math', title: 'Complex Numbers & Quadratic Eq', chapterId: 'c11-math-5' }
        ]),
        'MAY': createMonth('MAY', [
            { subjectId: 'physics', title: 'Work, Energy & Power', chapterId: 'c11-phy-5' },
            { subjectId: 'chemistry', title: 'States of Matter', chapterId: 'c11-chem-5' },
            { subjectId: 'math', title: 'Linear Inequalities', chapterId: 'c11-math-6' },
            { subjectId: 'math', title: 'Permutations & Combinations', chapterId: 'c11-math-7' }
        ]),
        'JUN': createMonth('JUN', [
            { subjectId: 'physics', title: 'Rotational Motion', chapterId: 'c11-phy-6' },
            { subjectId: 'chemistry', title: 'Thermodynamics', chapterId: 'c11-chem-6' },
            { subjectId: 'math', title: 'Binomial Theorem', chapterId: 'c11-math-8' },
            { subjectId: 'math', title: 'Sequence & Series', chapterId: 'c11-math-9' }
        ]),
        'JUL': createMonth('JUL', [
            { subjectId: 'physics', title: 'Gravitation', chapterId: 'c11-phy-7' },
            { subjectId: 'chemistry', title: 'Equilibrium', chapterId: 'c11-chem-7' },
            { subjectId: 'math', title: 'Straight Lines', chapterId: 'c11-math-10' }
        ]),
        'AUG': createMonth('AUG', [
            { subjectId: 'physics', title: 'Mechanical Properties of Solids', chapterId: 'c11-phy-8' },
            { subjectId: 'chemistry', title: 'Redox Reactions', chapterId: 'c11-chem-8' },
            { subjectId: 'math', title: 'Conic Sections', chapterId: 'c11-math-11' }
        ]),
        'SEP': createMonth('SEP', [
            { subjectId: 'physics', title: 'Mechanical Properties of Fluids', chapterId: 'c11-phy-9' },
            { subjectId: 'chemistry', title: 'Hydrogen', chapterId: 'c11-chem-9' },
            { subjectId: 'math', title: 'Intro to 3D Geometry', chapterId: 'c11-math-12' }
        ]),
        'OCT': createMonth('OCT', [
            { subjectId: 'physics', title: 'Thermal Properties of Matter', chapterId: 'c11-phy-10' },
            { subjectId: 'chemistry', title: 's-Block Elements', chapterId: 'c11-chem-10' },
            { subjectId: 'math', title: 'Limits & Derivatives', chapterId: 'c11-math-13' }
        ]),
        'NOV': createMonth('NOV', [
            { subjectId: 'physics', title: 'Thermodynamics', chapterId: 'c11-phy-11' },
            { subjectId: 'chemistry', title: 'Basic Organic Chemistry', chapterId: 'c11-chem-11' },
            { subjectId: 'math', title: 'Mathematical Reasoning', chapterId: 'c11-math-14' },
            { subjectId: 'math', title: 'Statistics', chapterId: 'c11-math-15' }
        ]),
        'DEC': createMonth('DEC', [
            { subjectId: 'physics', title: 'Oscillations & Waves', chapterId: 'c11-phy-12' },
            { subjectId: 'chemistry', title: 'Hydrocarbons', chapterId: 'c11-chem-12' },
            { subjectId: 'chemistry', title: 'Environmental Chemistry', chapterId: 'c11-chem-13' },
            { subjectId: 'math', title: 'Probability', chapterId: 'c11-math-16' }
        ])
    }
};

export const CLASS_12_SYLLABUS: SeasonStructure = {
    classLevel: '12',
    months: {
        'JAN': createMonth('JAN', [
            { subjectId: 'physics', title: 'Electrostatics', chapterId: 'c12-phy-1' },
            { subjectId: 'physics', title: 'Potential & Capacitance', chapterId: 'c12-phy-2' },
            { subjectId: 'chemistry', title: 'Solid State', chapterId: 'c12-chem-1' },
            { subjectId: 'chemistry', title: 'Solutions', chapterId: 'c12-chem-2' },
            { subjectId: 'math', title: 'Relations & Functions', chapterId: 'c12-math-1' },
            { subjectId: 'math', title: 'Inverse Trig Functions', chapterId: 'c12-math-2' }
        ]),
        'FEB': createMonth('FEB', [
            { subjectId: 'physics', title: 'Current Electricity', chapterId: 'c12-phy-3' },
            { subjectId: 'chemistry', title: 'Electrochemistry', chapterId: 'c12-chem-3' },
            { subjectId: 'math', title: 'Matrices', chapterId: 'c12-math-3' },
            { subjectId: 'math', title: 'Determinants', chapterId: 'c12-math-4' }
        ]),
        'MAR': createMonth('MAR', [
            { subjectId: 'physics', title: 'Moving Charges & Magnetism', chapterId: 'c12-phy-4' },
            { subjectId: 'chemistry', title: 'Chemical Kinetics', chapterId: 'c12-chem-4' },
            { subjectId: 'chemistry', title: 'Surface Chemistry', chapterId: 'c12-chem-5' },
            { subjectId: 'math', title: 'Continuity & Differentiability', chapterId: 'c12-math-5' }
        ]),
        'APR': createMonth('APR', [
            { subjectId: 'physics', title: 'Magnetism & Matter', chapterId: 'c12-phy-5' },
            { subjectId: 'physics', title: 'EMI', chapterId: 'c12-phy-6' },
            { subjectId: 'chemistry', title: 'Metallurgy', chapterId: 'c12-chem-6' },
            { subjectId: 'math', title: 'Applications of Derivatives', chapterId: 'c12-math-6' }
        ]),
        'MAY': createMonth('MAY', [
            { subjectId: 'physics', title: 'Alternating Current', chapterId: 'c12-phy-7' },
            { subjectId: 'chemistry', title: 'p-Block (Part 1)', chapterId: 'c12-chem-7' },
            { subjectId: 'math', title: 'Integrals', chapterId: 'c12-math-7' }
        ]),
        'JUN': createMonth('JUN', [
            { subjectId: 'physics', title: 'EM Waves', chapterId: 'c12-phy-8' },
            { subjectId: 'physics', title: 'Ray Optics', chapterId: 'c12-phy-9' },
            { subjectId: 'chemistry', title: 'p-Block (Part 2)', chapterId: 'c12-chem-8' },
            { subjectId: 'math', title: 'App. of Integrals', chapterId: 'c12-math-8' },
            { subjectId: 'math', title: 'Differential Equations', chapterId: 'c12-math-9' }
        ]),
        'JUL': createMonth('JUL', [
            { subjectId: 'physics', title: 'Wave Optics', chapterId: 'c12-phy-10' },
            { subjectId: 'chemistry', title: 'd- and f-Block', chapterId: 'c12-chem-9' },
            { subjectId: 'math', title: 'Vectors', chapterId: 'c12-math-10' }
        ]),
        'AUG': createMonth('AUG', [
            { subjectId: 'physics', title: 'Dual Nature of Radiation', chapterId: 'c12-phy-11' },
            { subjectId: 'chemistry', title: 'Coordination Compounds', chapterId: 'c12-chem-10' },
            { subjectId: 'math', title: '3D Geometry', chapterId: 'c12-math-11' }
        ]),
        'SEP': createMonth('SEP', [
            { subjectId: 'physics', title: 'Atoms', chapterId: 'c12-phy-12' },
            { subjectId: 'physics', title: 'Nuclei', chapterId: 'c12-phy-13' },
            { subjectId: 'chemistry', title: 'Haloalkanes & Haloarenes', chapterId: 'c12-chem-11' },
            { subjectId: 'math', title: 'Linear Programming', chapterId: 'c12-math-12' }
        ]),
        'OCT': createMonth('OCT', [
            { subjectId: 'physics', title: 'Semiconductor Electronics', chapterId: 'c12-phy-14' },
            { subjectId: 'physics', title: 'Communication Systems', chapterId: 'c12-phy-15' },
            { subjectId: 'chemistry', title: 'Alcohols, Phenols & Ethers', chapterId: 'c12-chem-12' },
            { subjectId: 'math', title: 'Probability', chapterId: 'c12-math-13' }
        ]),
        'NOV': createMonth('NOV', [
            { subjectId: 'physics', title: 'Full Physics Revision', chapterId: 'c12-phy-rev' },
            { subjectId: 'chemistry', title: 'Aldehydes, Ketones', chapterId: 'c12-chem-13' },
            { subjectId: 'chemistry', title: 'Amines', chapterId: 'c12-chem-14' },
            { subjectId: 'chemistry', title: 'Biomolecules', chapterId: 'c12-chem-15' },
            { subjectId: 'math', title: 'Full Maths Revision', chapterId: 'c12-math-rev' }
        ]),
        'DEC': createMonth('DEC', [
             { subjectId: 'general', title: 'Final Board Mode', chapterId: 'c12-exam-mode' },
             { subjectId: 'general', title: 'Mock Tests & Sample Papers', chapterId: 'c12-sample' }
        ])
    }
};

export const DEFAULT_SEASON_STRUCTURES = {
    '9': CLASS_9_SYLLABUS,
    '10': CLASS_10_SYLLABUS,
    '11': CLASS_11_SYLLABUS,
    '12': CLASS_12_SYLLABUS
};
