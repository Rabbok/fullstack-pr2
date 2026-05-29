import React from 'react';

export default function Projects({ projects, title }) {
    return (
        <div style={{ padding: '20px' }}>
            <h1>{title}</h1>

            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Назва проєкту</th>
                        <th>Статус</th>
                    </tr>
                </thead>

                <tbody>
                    {projects.map(project => (
                        <tr key={project.id}>
                            <td>{project.id}</td>
                            <td>{project.name}</td>
                            <td>{project.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}