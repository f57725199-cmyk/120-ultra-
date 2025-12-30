
import time
from playwright.sync_api import sync_playwright, expect

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={'width': 1280, 'height': 720})
        page = context.new_page()

        print("Injecting Student User...")
        page.goto("http://localhost:5174/")
        
        page.evaluate("""
            localStorage.setItem('nst_current_user', JSON.stringify({
                id: 'STUDENT-001',
                name: 'Test Student',
                mobile: '9999999999',
                email: 'student@test.com',
                role: 'STUDENT',
                credits: 100,
                classLevel: '10',
                board: 'CBSE',
                isPremium: false,
                studyMode: 'SEASON' // Explicitly set or let default handle
            }));
            localStorage.setItem('nst_terms_accepted', 'true');
            localStorage.setItem('nst_has_seen_welcome', 'true');
        """)
        
        page.reload()
        time.sleep(3)
        
        # Check where we landed
        if page.is_visible('button:has-text("Exit Season")'):
             print("✅ Loaded directly into Season View (Default behavior confirmed).")
             page.screenshot(path="verification/2_season_view_direct.png")
             
             # Test Class Switch
             print("Testing Class Switch...")
             page.click('text=12') # Class 12 button
             time.sleep(1)
             page.screenshot(path="verification/3_season_view_class12.png")
             
             # Exit
             print("Exiting Season Mode...")
             page.click('button:has-text("Exit Season")')
             page.wait_for_selector('text=My Study Hub')
             print("✅ Exited to Normal Dashboard.")
        else:
             print("Loaded into Normal Dashboard.")
             page.screenshot(path="verification/1_student_dashboard_injected.png")
             
             if page.is_visible('button:has-text("Switch to Season Mode")'):
                 page.click('button:has-text("Switch to Season Mode")')
                 page.wait_for_selector('button:has-text("Exit Season")')
                 print("✅ Switched to Season Mode manually.")
                 page.screenshot(path="verification/2_season_view_manual.png")

        # 3. Admin Login (Inject User)
        print("Injecting Admin User...")
        page.evaluate("""
            localStorage.setItem('nst_current_user', JSON.stringify({
                id: 'ADMIN-001',
                name: 'Admin User',
                mobile: '8227070298',
                email: 'admin@iic.com',
                role: 'ADMIN',
                credits: 9999,
                isPremium: true
            }));
        """)
        page.reload()
        time.sleep(2)
        
        try:
            page.wait_for_selector('text=Admin Console', timeout=10000)
            print("✅ Admin Dashboard loaded.")
            page.screenshot(path="verification/4_admin_dashboard.png")
        except:
            print("❌ Admin Dashboard load failed.")
            page.screenshot(path="verification/error_admin_dash.png")
            return

        # Navigate to Season Plan
        try:
            page.click('text=Season Plan')
            page.wait_for_selector('text=Season Planner Config', timeout=5000)
            page.screenshot(path="verification/5_admin_season_planner.png")
            print("✅ Admin Season Planner loaded.")
            
            # Interaction
            page.click('text=12') # Class 12 button
            page.click('text=JAN')
            page.screenshot(path="verification/6_admin_season_editor.png")
            print("✅ Admin Season Editor Interaction Success.")
        except Exception as e:
            print(f"❌ Season Plan navigation/interaction failed: {e}")
            page.screenshot(path="verification/error_admin_season.png")

        browser.close()

if __name__ == "__main__":
    run()
