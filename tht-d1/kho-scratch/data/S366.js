makeLesson("S366", {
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
        "wait",
        0.8
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "round",
            [
              "/",
              [
                "mx"
              ],
              60
            ]
          ],
          [
            "/",
            [
              "costume",
              "number"
            ],
            2
          ]
        ],
        [
          [
            "nextCostume"
          ],
          [
            "wait",
            0.8
          ],
          [
            "nextCostume"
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
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "round",
          [
            "/",
            [
              "mx"
            ],
            60
          ]
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "thirdWear": 8
  },
  "hint": "Thay thứ tự sáng:Đổi các mặt thẻ và điều kiện tương ứng.",
  "positions": [
    [
      -165,
      -100
    ],
    [
      165,
      -100
    ],
    [
      90,
      40
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    29,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Nhìn thẻ sáng, đợi tắt rồi chọn lại vị trí trong hàng. Hàng có 2 thẻ, đúng mới tăng lên 3 và 4 thẻ. Chọn sai không tăng số; không được chọn lúc đang sáng. Cờ xanh chơi lại.",
    "call": "Hiện màn đông thẻ nhất tìm đúng",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "point": [
              60,
              40
            ],
            "name": "Dãy thẻ"
          },
          {
            "delay": 1
          },
          {
            "point": [
              120,
              40
            ],
            "name": "Dãy thẻ"
          },
          {
            "delay": 1
          },
          {
            "point": [
              180,
              40
            ],
            "name": "Dãy thẻ"
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "thirdWear": 8
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "point": [
              0,
              40
            ],
            "name": "Dãy thẻ"
          }
        ],
        "expect": {
          "thirdWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "delay": 1
          },
          {
            "point": [
              60,
              40
            ],
            "name": "Dãy thẻ"
          },
          {
            "delay": 1
          },
          {
            "point": [
              0,
              40
            ],
            "name": "Dãy thẻ"
          }
        ],
        "expect": {
          "thirdWear": 4
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              60,
              40
            ],
            "name": "Dãy thẻ"
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "thirdWear": 2
        }
      }
    ]
  }
});
