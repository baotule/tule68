makeLesson("S066", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "size",
        30
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "nextCostume"
      ],
      [
        "size",
        [
          "+",
          20,
          [
            "×",
            10,
            [
              "costume",
              "number"
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "say",
        [
          "join",
          "Cánh ",
          [
            "ofX",
            "size",
            "Bướm"
          ]
        ]
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3
      ],
      "kind": "variable",
      "wrong": [
        "size",
        30
      ]
    }
  ],
  "count": 1,
  "tests": {
    "size": 40,
    "wear": 2,
    "say": "Cánh 40"
  },
  "hint": "Cánh cực lớn:Thử tăng 15% theo số dáng.",
  "positions": [
    [
      -70,
      25
    ],
    [
      150,
      -60
    ],
    [
      -150,
      -105
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    26,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bướm đổi một trong ba dáng, cánh lớn dần từ 30% đến 40%, 50% rồi về 30%. Bấm Chim sẻ để đọc cỡ cánh hiện tại. Cờ xanh đưa Bướm về dáng đầu.",
    "call": "Chim sẻ nhận ra bạn mới",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "size": 40,
          "wear": 2,
          "say": "Cánh 40"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "size": 50,
          "wear": 3,
          "say": "Cánh 50"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "size": 30,
          "wear": 1,
          "say": "Cánh 30"
        }
      }
    ]
  }
});
