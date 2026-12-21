function AdminHeader({ title, description }) {
    return (
        <header className="admin-header">

            <div>
                <h1>{title}</h1>

                {description && (
                    <p>{description}</p>
                )}
            </div>

            <div className="admin-header-profile">

                <div className="admin-header-avatar">
                    A
                </div>

                <div>
                    <strong>Administrator</strong>
                    <span>Admin</span>
                </div>

            </div>

        </header>
    );
}

export default AdminHeader;