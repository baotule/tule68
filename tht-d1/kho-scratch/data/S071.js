makeLesson("S071", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "set",
        "Mặt",
        1
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "nextCostume"
      ],
      [
        "set",
        "Mặt",
        [
          "costume",
          "number"
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "say",
        [
          "item",
          [
            "var",
            "Mặt"
          ],
          "Lời"
        ]
      ],
      [
        "wait",
        0.15
      ],
      [
        "send",
        "Chào"
      ]
    ],
    [
      1,
      [
        "receive",
        "Chào"
      ],
      [
        "say",
        [
          "item",
          [
            "var",
            "Mặt"
          ],
          "Đáp"
        ]
      ]
    ]
  ],
  "vars": [
    "Mặt"
  ],
  "lists": {
    "Lời": [
      "Chào bạn!",
      "Bạn ổn không?",
      "Ồ, vui quá!"
    ],
    "Đáp": [
      "Chào bạn!",
      "Mình ở đây.",
      "Cùng chơi nhé!"
    ]
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2
      ],
      "kind": "variable",
      "wrong": [
        "say",
        [
          "item",
          1,
          "Đáp"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mặt": 2,
    "thirdWear": 2,
    "say": "Mình ở đây."
  },
  "hint": "Mặt bình tĩnh:Thêm lời chào và đáp thứ tư.",
  "positions": [
    [
      -135,
      -70
    ],
    [
      135,
      -70
    ],
    [
      0,
      55
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    30,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm mặt nạ đổi ba cảm xúc: vui, buồn, ngạc nhiên. Bấm Bạn nhỏ: đọc đúng lời chào theo nét mặt. Bạn đồng hành trả lời tương ứng. Cờ xanh mở lại mặt vui.",
    "call": "Hiện câu khớp cảm xúc",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Mặt": 2,
          "thirdWear": 2,
          "say": "Mình ở đây."
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Mặt": 1,
          "thirdWear": 1,
          "say": "Chào bạn!"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Mặt": 3,
          "thirdWear": 3,
          "say": "Cùng chơi nhé!"
        }
      }
    ]
  }
});
