const { sequelize, User } = require('./models');

async function createSampleData() {
  return sequelize.transaction(async (transaction) => {
    const [user, created] = await User.findOrCreate({
      where: { email: 'nikhil@example.com' },
      defaults: { name: 'Nikhil' },
      transaction
    });

    if (created) {
      await user.createPost(
        { title: 'Learning Node.js', content: 'I ran my first script.' },
        { transaction }
      );
      await user.createPost(
        { title: 'Learning Sequelize', content: 'One user can write many posts.' },
        { transaction }
      );
    }
    return user.id;
  });
}

async function main() {
  try {
    await sequelize.sync();
    const userId = await createSampleData();
    const user = await User.findByPk(userId, {
      include: 'posts',
      order: [[User.associations.posts, 'id', 'ASC']]
    });
    console.log(JSON.stringify(user, null, 2));
  } finally {
    await sequelize.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});