makeLesson("S315", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Chuỗi",
        0
      ],
      [
        "wear",
        "Một"
      ],
      [
        "show"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "<",
            [
              "mx"
            ],
            0
          ],
          [
            "=",
            [
              "costume",
              "number"
            ],
            1
          ]
        ],
        [
          [
            "add",
            "Chuỗi",
            1
          ],
          [
            "nextCostume"
          ]
        ],
        [
          [
            "hide"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Chuỗi"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Chuỗi",
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Chuỗi": 2,
    "thirdWear": 1
  },
  "hint": "Thử số mới:Đổi hai mặt thẻ thành 4 và 8.",
  "positions": [
    [
      -160,
      -110
    ],
    [
      160,
      -110
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm vào số bé hơn trên bộ thẻ 2 và 7. Hai thẻ đổi chỗ sau mỗi lần đúng, Chuỗi tăng 1. Chọn nhầm thì bộ thẻ biến mất, giữ chuỗi tới cờ xanh.",
    "call": "Chuỗi đúng dừng ở lần nhầm đầu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -75,
              0
            ],
            "name": "Bộ thẻ"
          },
          {
            "point": [
              75,
              0
            ],
            "name": "Bộ thẻ"
          }
        ],
        "expect": {
          "Chuỗi": 2,
          "thirdWear": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -75,
              0
            ],
            "name": "Bộ thẻ"
          }
        ],
        "expect": {
          "Chuỗi": 1,
          "thirdWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              75,
              0
            ],
            "name": "Bộ thẻ"
          }
        ],
        "expect": {
          "Chuỗi": 0,
          "thirdWear": 1,
          "thirdVisible": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -75,
              0
            ],
            "name": "Bộ thẻ"
          },
          {
            "point": [
              -75,
              0
            ],
            "name": "Bộ thẻ"
          }
        ],
        "expect": {
          "Chuỗi": 1,
          "thirdWear": 2,
          "thirdVisible": 0
        }
      }
    ]
  }
});
