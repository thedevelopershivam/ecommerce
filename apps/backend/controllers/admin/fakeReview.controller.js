const catchAsync = require("../../utils/catchAsync");
const { faker } = require("@faker-js/faker");

exports.fakeReviews = catchAsync(async (req, res, next) => {
  const rec = [];
  
  for (let i = 0; i < 1000; i++) {
    rec.push({
      name: faker.person.fullName(),
      email: faker.internet.email(),
      rating: faker.number.int({ min: 3, max: 5 }),
    });
  }

  return res.json({
    data: rec,
  });
});
